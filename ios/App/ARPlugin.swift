import Foundation
import UIKit
import WebKit
@preconcurrency import ARKit
import SceneKit
@preconcurrency import AVFoundation
@preconcurrency import Vision
@preconcurrency import CoreVideo

// MARK: - AR Bridge (WKScriptMessageHandler)

class ARBridgeHandler: NSObject, WKScriptMessageHandler, ARSCNViewDelegate, ARSessionDelegate {
    private weak var presentingVC: UIViewController?
    private weak var webView: WKWebView?
    private var qrViewController: QRScannerViewController?

    // Transparent AR overlay state
    private var sceneView: ARSCNView?
    private var detectedMarkers = Set<String>()
    private var savedWebviewOpaque: Bool = true
    private var savedWebviewBg: UIColor?
    private var savedScrollBg: UIColor?

    // In-AR QR detection (Vision) — runs alongside image tracking
    private let qrQueue = DispatchQueue(label: "kasm.ar.qr", qos: .userInitiated)
    private var qrFrameCounter: Int = 0
    private let qrFrameStride: Int = 6   // ~10Hz at 60fps
    private var lastQRString: String?
    private var lastQRTimestamp: TimeInterval = 0
    private var qrInFlight = false

    // Pinch-to-zoom
    private var currentZoom: CGFloat = 1.0
    private let minZoom: CGFloat = 1.0
    private let maxZoom: CGFloat = 4.0
    private var pinchStartZoom: CGFloat = 1.0

    init(presentingVC: UIViewController, webView: WKWebView) {
        self.presentingVC = presentingVC
        self.webView = webView
        super.init()
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "arBridge", let body = message.body as? String else { return }
        print("[ARBridge] received: \(body)")
        DispatchQueue.main.async {
            switch body {
            case "startAR": self.startAR()
            case "stopAR":  self.stopAR()
            case "scanQR":  self.startQRScan()
            case "resetZoom": self.resetZoom(animated: true)
            default: print("[ARBridge] unknown: \(body)")
            }
        }
    }

    private func startAR() {
        guard sceneView == nil else {
            print("[ARBridge] startAR called but already running")
            return
        }
        guard let webView = webView, let container = webView.superview else {
            print("[ARBridge] no webview/container")
            return
        }

        // Make the webview transparent so ARSCNView shows behind it.
        savedWebviewOpaque = webView.isOpaque
        savedWebviewBg    = webView.backgroundColor
        savedScrollBg     = webView.scrollView.backgroundColor
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear

        let ar = ARSCNView(frame: container.bounds)
        ar.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        ar.delegate = self
        ar.session.delegate = self
        container.insertSubview(ar, belowSubview: webView)
        sceneView = ar

        // Pinch-to-zoom (visual only — ARKit still reads the full sensor frame).
        let pinch = UIPinchGestureRecognizer(target: self, action: #selector(handlePinch(_:)))
        ar.addGestureRecognizer(pinch)
        currentZoom = 1.0

        guard let referenceImages = ARReferenceImage.referenceImages(
            inGroupNamed: "ARImages",
            bundle: Bundle.main
        ) else {
            sendEventToJS("arError", data: ["message": "No AR images found"])
            return
        }
        let config = ARImageTrackingConfiguration()
        config.trackingImages = referenceImages
        config.maximumNumberOfTrackedImages = 3
        ar.session.run(config, options: [.resetTracking, .removeExistingAnchors])

        sendEventToJS("arStarted", data: [:])
    }

    private func stopAR() {
        sceneView?.session.pause()
        sceneView?.session.delegate = nil
        sceneView?.removeFromSuperview()
        sceneView = nil
        detectedMarkers.removeAll()
        qrFrameCounter = 0
        lastQRString = nil
        lastQRTimestamp = 0
        currentZoom = 1.0

        if let webView = webView {
            webView.isOpaque = savedWebviewOpaque
            webView.backgroundColor = savedWebviewBg
            webView.scrollView.backgroundColor = savedScrollBg
        }

        sendEventToJS("arStopped", data: [:])
    }

    // MARK: - Pinch zoom

    @objc private func handlePinch(_ gesture: UIPinchGestureRecognizer) {
        guard let ar = sceneView else { return }
        switch gesture.state {
        case .began:
            pinchStartZoom = currentZoom
        case .changed:
            let target = max(minZoom, min(maxZoom, pinchStartZoom * gesture.scale))
            currentZoom = target
            ar.layer.transform = CATransform3DMakeScale(target, target, 1)
            sendEventToJS("zoomChanged", data: ["zoom": Double(target)])
        case .ended, .cancelled, .failed:
            sendEventToJS("zoomChanged", data: ["zoom": Double(currentZoom)])
        default:
            break
        }
    }

    private func resetZoom(animated: Bool) {
        guard let ar = sceneView else { return }
        currentZoom = 1.0
        let apply = { ar.layer.transform = CATransform3DIdentity }
        if animated {
            UIView.animate(withDuration: 0.25) { apply() }
        } else {
            apply()
        }
        sendEventToJS("zoomChanged", data: ["zoom": 1.0])
    }

    // MARK: - ARSessionDelegate (per-frame QR detection)

    nonisolated func session(_ session: ARSession, didUpdate frame: ARFrame) {
        // Hop to main to read mutable state safely; this delegate is called off-main.
        DispatchQueue.main.async { [weak self] in
            guard let self = self else { return }
            self.qrFrameCounter &+= 1
            guard self.qrFrameCounter % self.qrFrameStride == 0 else { return }
            guard !self.qrInFlight else { return }
            self.qrInFlight = true
            let pixelBuffer = frame.capturedImage
            let zoom = self.currentZoom
            self.qrQueue.async { [weak self] in
                self?.detectQR(in: pixelBuffer, zoom: zoom)
            }
        }
    }

    nonisolated private func detectQR(in pixelBuffer: CVPixelBuffer, zoom: CGFloat) {
        defer { DispatchQueue.main.async { [weak self] in self?.qrInFlight = false } }

        let request = VNDetectBarcodesRequest()
        request.symbologies = [.qr]
        // Center-crop the search region for an effective digital zoom.
        // regionOfInterest is normalised; (0,0) is bottom-left.
        let side = 1.0 / max(1.0, zoom)
        let origin = (1.0 - side) / 2.0
        request.regionOfInterest = CGRect(x: origin, y: origin, width: side, height: side)

        let handler = VNImageRequestHandler(cvPixelBuffer: pixelBuffer, orientation: .right, options: [:])
        do {
            try handler.perform([request])
        } catch {
            return
        }
        guard let results = request.results, let first = results.first,
              let payload = first.payloadStringValue, !payload.isEmpty else { return }

        let now = Date().timeIntervalSince1970
        DispatchQueue.main.async { [weak self] in
            guard let self = self else { return }
            // Dedup: same payload within 2s = ignore.
            if payload == self.lastQRString && (now - self.lastQRTimestamp) < 2.0 {
                self.lastQRTimestamp = now
                return
            }
            self.lastQRString = payload
            self.lastQRTimestamp = now
            AudioServicesPlaySystemSound(SystemSoundID(kSystemSoundID_Vibrate))
            self.sendEventToJS("qrDetected", data: ["code": payload])
        }
    }

    // MARK: - ARSCNViewDelegate

    nonisolated func renderer(_ renderer: SCNSceneRenderer, didAdd node: SCNNode, for anchor: ARAnchor) {
        guard let imageAnchor = anchor as? ARImageAnchor else { return }
        let name = imageAnchor.referenceImage.name ?? "unknown"
        DispatchQueue.main.async {
            if !self.detectedMarkers.contains(name) {
                self.detectedMarkers.insert(name)
                self.sendEventToJS("markerDetected", data: ["marker": name])
            }
            // Auto-snap zoom back so the user can read the page comfortably.
            if self.currentZoom != 1.0 { self.resetZoom(animated: true) }
        }
    }

    nonisolated func renderer(_ renderer: SCNSceneRenderer, didRemove node: SCNNode, for anchor: ARAnchor) {
        guard let imageAnchor = anchor as? ARImageAnchor else { return }
        let name = imageAnchor.referenceImage.name ?? "unknown"
        DispatchQueue.main.async {
            self.detectedMarkers.remove(name)
            self.sendEventToJS("markerLost", data: ["marker": name])
        }
    }

    private func startQRScan() {
        guard let presentingVC = presentingVC else {
            print("[ARBridge] no presentingVC for QR")
            return
        }
        print("[ARBridge] startQRScan")
        let vc = QRScannerViewController()
        vc.modalPresentationStyle = .fullScreen
        vc.onQRCodeScanned = { [weak self] code in
            print("[ARBridge] QR scanned: \(code)")
            self?.sendEventToJS("qrScanned", data: ["code": code])
            vc.dismiss(animated: true)
            self?.qrViewController = nil
        }
        vc.onDismiss = { [weak self] in
            self?.qrViewController = nil
            self?.sendEventToJS("qrCancelled", data: [:])
        }
        qrViewController = vc
        presentingVC.present(vc, animated: true)
    }

    private func sendEventToJS(_ event: String, data: [String: Any]) {
        guard let jsonData = try? JSONSerialization.data(withJSONObject: data),
              let jsonStr = String(data: jsonData, encoding: .utf8) else { return }
        let js = "window.dispatchEvent(new CustomEvent('ar_\(event)', {detail: \(jsonStr)}))"
        webView?.evaluateJavaScript(js) { _, error in
            if let error = error { print("[ARBridge] JS eval error: \(error)") }
        }
    }
}

// MARK: - AR View Controller

class ARViewController: UIViewController, ARSCNViewDelegate {
    var onMarkerDetected: ((String) -> Void)?
    var onDismiss: (() -> Void)?

    private var sceneView: ARSCNView!
    private var detectedMarkers = Set<String>()
    private var statusLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        setupSceneView()
        setupCloseButton()
        setupStatusLabel()
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        startARSession()
    }

    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        sceneView.session.pause()
    }

    // MARK: Setup

    private func setupSceneView() {
        sceneView = ARSCNView(frame: view.bounds)
        sceneView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        sceneView.delegate = self
        view.addSubview(sceneView)
    }

    private func setupCloseButton() {
        var config = UIButton.Configuration.filled()
        config.title = "✕ Close"
        config.baseForegroundColor = .white
        config.baseBackgroundColor = UIColor.black.withAlphaComponent(0.6)
        config.contentInsets = NSDirectionalEdgeInsets(top: 8, leading: 16, bottom: 8, trailing: 16)
        let btn = UIButton(configuration: config)
        btn.layer.cornerRadius = 20
        btn.clipsToBounds = true
        btn.translatesAutoresizingMaskIntoConstraints = false
        btn.addTarget(self, action: #selector(closeTapped), for: .touchUpInside)
        view.addSubview(btn)
        NSLayoutConstraint.activate([
            btn.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 16),
            btn.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -16),
        ])
    }

    private func setupStatusLabel() {
        statusLabel = UILabel()
        statusLabel.text = "Point camera at a textbook page"
        statusLabel.textColor = .white
        statusLabel.font = UIFont.systemFont(ofSize: 15, weight: .medium)
        statusLabel.backgroundColor = UIColor.black.withAlphaComponent(0.6)
        statusLabel.textAlignment = .center
        statusLabel.layer.cornerRadius = 12
        statusLabel.clipsToBounds = true
        statusLabel.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(statusLabel)
        NSLayoutConstraint.activate([
            statusLabel.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -24),
            statusLabel.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            statusLabel.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, constant: -32),
            statusLabel.heightAnchor.constraint(equalToConstant: 44),
        ])
    }

    // MARK: AR Session

    private func startARSession() {
        guard let referenceImages = ARReferenceImage.referenceImages(
            inGroupNamed: "ARImages",
            bundle: Bundle.main
        ) else {
            showStatus("⚠️ No AR images found in ARImages group")
            return
        }
        let config = ARImageTrackingConfiguration()
        config.trackingImages = referenceImages
        config.maximumNumberOfTrackedImages = 3
        sceneView.session.run(config, options: [.resetTracking, .removeExistingAnchors])
        showStatus("Point camera at a textbook page")
    }

    // MARK: ARSCNViewDelegate

    nonisolated func renderer(_ renderer: SCNSceneRenderer, didAdd node: SCNNode, for anchor: ARAnchor) {
        guard let imageAnchor = anchor as? ARImageAnchor else { return }
        let name = imageAnchor.referenceImage.name ?? "unknown"
        DispatchQueue.main.async {
            self.showStatus("📖 Detected: \(name)")
            if !self.detectedMarkers.contains(name) {
                self.detectedMarkers.insert(name)
                self.onMarkerDetected?(name)
            }
        }
    }

    nonisolated func renderer(_ renderer: SCNSceneRenderer, didRemove node: SCNNode, for anchor: ARAnchor) {
        guard let imageAnchor = anchor as? ARImageAnchor else { return }
        let name = imageAnchor.referenceImage.name ?? "unknown"
        DispatchQueue.main.async {
            self.detectedMarkers.remove(name)
            if self.detectedMarkers.isEmpty {
                self.showStatus("Point camera at a textbook page")
            }
        }
    }

    private func showStatus(_ text: String) {
        statusLabel.text = "  \(text)  "
    }

    @objc private func closeTapped() {
        dismiss(animated: true)
        onDismiss?()
    }
}

// MARK: - QR Scanner View Controller

class QRScannerViewController: UIViewController, AVCaptureMetadataOutputObjectsDelegate {
    var onQRCodeScanned: ((String) -> Void)?
    var onDismiss: (() -> Void)?

    private var captureSession: AVCaptureSession!
    private var previewLayer: AVCaptureVideoPreviewLayer!
    private var hasScanned = false

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        setupCamera()
        setupCloseButton()
        setupStatusLabel()
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        let session = captureSession
        if session?.isRunning == false {
            DispatchQueue.global(qos: .userInitiated).async {
                session?.startRunning()
            }
        }
    }

    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        if captureSession?.isRunning == true {
            captureSession.stopRunning()
        }
    }

    private func setupCamera() {
        captureSession = AVCaptureSession()

        guard let videoCaptureDevice = AVCaptureDevice.default(for: .video) else {
            print("[QRScanner] No camera available")
            return
        }

        guard let videoInput = try? AVCaptureDeviceInput(device: videoCaptureDevice) else {
            print("[QRScanner] Could not create video input")
            return
        }

        if captureSession.canAddInput(videoInput) {
            captureSession.addInput(videoInput)
        }

        let metadataOutput = AVCaptureMetadataOutput()
        if captureSession.canAddOutput(metadataOutput) {
            captureSession.addOutput(metadataOutput)
            metadataOutput.setMetadataObjectsDelegate(self, queue: DispatchQueue.main)
            metadataOutput.metadataObjectTypes = [.qr]
        }

        previewLayer = AVCaptureVideoPreviewLayer(session: captureSession)
        previewLayer.frame = view.layer.bounds
        previewLayer.videoGravity = .resizeAspectFill
        view.layer.addSublayer(previewLayer)
    }

    private func setupCloseButton() {
        var config = UIButton.Configuration.filled()
        config.title = "✕ Close"
        config.baseForegroundColor = .white
        config.baseBackgroundColor = UIColor.black.withAlphaComponent(0.6)
        config.contentInsets = NSDirectionalEdgeInsets(top: 8, leading: 16, bottom: 8, trailing: 16)
        let btn = UIButton(configuration: config)
        btn.layer.cornerRadius = 20
        btn.clipsToBounds = true
        btn.translatesAutoresizingMaskIntoConstraints = false
        btn.addTarget(self, action: #selector(closeTapped), for: .touchUpInside)
        view.addSubview(btn)
        NSLayoutConstraint.activate([
            btn.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 16),
            btn.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -16),
        ])
    }

    private func setupStatusLabel() {
        let label = UILabel()
        label.text = "  Point camera at QR code  "
        label.textColor = .white
        label.font = UIFont.systemFont(ofSize: 15, weight: .medium)
        label.backgroundColor = UIColor.black.withAlphaComponent(0.6)
        label.textAlignment = .center
        label.layer.cornerRadius = 12
        label.clipsToBounds = true
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)
        NSLayoutConstraint.activate([
            label.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -24),
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
        ])
    }

    // MARK: AVCaptureMetadataOutputObjectsDelegate

    nonisolated func metadataOutput(_ output: AVCaptureMetadataOutput, didOutput metadataObjects: [AVMetadataObject], from connection: AVCaptureConnection) {
        guard let metadataObject = metadataObjects.first as? AVMetadataMachineReadableCodeObject,
              metadataObject.type == .qr,
              let stringValue = metadataObject.stringValue else { return }

        DispatchQueue.main.async {
            guard !self.hasScanned else { return }
            self.hasScanned = true
            self.captureSession.stopRunning()
            AudioServicesPlaySystemSound(SystemSoundID(kSystemSoundID_Vibrate))
            self.onQRCodeScanned?(stringValue)
        }
    }

    @objc private func closeTapped() {
        captureSession?.stopRunning()
        dismiss(animated: true)
        onDismiss?()
    }
}
