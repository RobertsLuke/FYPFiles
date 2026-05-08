// Direct WebKit bridge — bypasses Capacitor plugin system entirely.
// Native side registers window.webkit.messageHandlers.arBridge in viewDidLoad.
// Events come back as CustomEvents on window: ar_markerDetected, ar_arStopped.

declare global {
  interface Window {
    webkit?: {
      messageHandlers?: {
        arBridge?: {
          postMessage: (message: string) => void;
        };
      };
    };
  }
}

export function startAR(): void {
  console.log('[ar-plugin] postMessage startAR');
  window.webkit?.messageHandlers?.arBridge?.postMessage('startAR');
}

export function stopAR(): void {
  console.log('[ar-plugin] postMessage stopAR');
  window.webkit?.messageHandlers?.arBridge?.postMessage('stopAR');
}

export function isARAvailable(): boolean {
  return !!window.webkit?.messageHandlers?.arBridge;
}
