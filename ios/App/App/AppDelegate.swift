import UIKit
import Capacitor
import GoogleSignIn

@main
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?
    private var arBridgeHandler: ARBridgeHandler?
    private var googleSignInBridge: GoogleSignInBridge?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        return true
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        guard arBridgeHandler == nil else { return }
        setupBridges()
    }

    private func setupBridges() {
        let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene
        guard let rootVC = scene?.windows.first?.rootViewController as? CAPBridgeViewController,
              let webView = rootVC.webView else {
            print("[AppDelegate] webView not ready, retrying in 0.5s")
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { [weak self] in
                self?.setupBridges()
            }
            return
        }
        // AR bridge
        let arHandler = ARBridgeHandler(presentingVC: rootVC, webView: webView)
        arBridgeHandler = arHandler
        webView.configuration.userContentController.add(arHandler, name: "arBridge")
        print("[AppDelegate] arBridge handler registered on webView")

        // Google Sign-In bridge
        let googleHandler = GoogleSignInBridge(presentingVC: rootVC, webView: webView)
        googleSignInBridge = googleHandler
        webView.configuration.userContentController.add(googleHandler, name: "googleSignIn")
        print("[AppDelegate] googleSignIn handler registered on webView")
    }

    func applicationWillResignActive(_ application: UIApplication) {}
    func applicationDidEnterBackground(_ application: UIApplication) {}
    func applicationWillEnterForeground(_ application: UIApplication) {}
    func applicationWillTerminate(_ application: UIApplication) {}

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Handle Google Sign-In callback
        if GIDSignIn.sharedInstance.handle(url) {
            return true
        }
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        if let url = userActivity.webpageURL {
            return ApplicationDelegateProxy.shared.application(application, open: url, options: [:])
        }
        return true
    }
}
