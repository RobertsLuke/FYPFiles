import UIKit
import WebKit
import GoogleSignIn

/// Native bridge for Google Sign-In. The web layer calls this via
/// `window.webkit.messageHandlers.googleSignIn.postMessage("signIn")`
/// and receives the ID token back via a JS event.
class GoogleSignInBridge: NSObject, WKScriptMessageHandler {
    private weak var webView: WKWebView?
    private weak var presentingVC: UIViewController?

    init(presentingVC: UIViewController, webView: WKWebView) {
        self.presentingVC = presentingVC
        self.webView = webView
        super.init()
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard let action = message.body as? String, action == "signIn" else { return }
        signIn()
    }

    private func signIn() {
        guard let vc = presentingVC else { return }

        GIDSignIn.sharedInstance.signIn(withPresenting: vc) { [weak self] result, error in
            if let error = error {
                print("[GoogleSignInBridge] Error: \(error.localizedDescription)")
                self?.sendToWeb(event: "googleSignInError",
                               data: "{\"error\": \"\(error.localizedDescription)\"}")
                return
            }
            guard let idToken = result?.user.idToken?.tokenString else {
                self?.sendToWeb(event: "googleSignInError",
                               data: "{\"error\": \"No ID token\"}")
                return
            }
            let displayName = result?.user.profile?.name ?? ""
            let email = result?.user.profile?.email ?? ""
            self?.sendToWeb(event: "googleSignInSuccess",
                           data: "{\"idToken\": \"\(idToken)\", \"displayName\": \"\(displayName)\", \"email\": \"\(email)\"}")
        }
    }

    private func sendToWeb(event: String, data: String) {
        let js = "window.dispatchEvent(new CustomEvent('\(event)', { detail: \(data) }));"
        DispatchQueue.main.async {
            self.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }
}
