import { useState, useRef, useEffect, useLayoutEffect } from "react";
import "./ARPreview.css";

type DockKey = "open" | "decks" | "progress" | "terms";

interface Props {
  marker: string | null;        // non-null when a page is detected
  zoom?: number;                // current AR zoom (1.0 = no zoom)
  qrError?: string | null;      // surfaced from useAR after a failed QR/manual join
  onOpenLesson: () => void;     // opens the detected lesson + stops AR
  onClose: () => void;          // stops AR + dismisses overlay
  onJoinByCode?: (code: string) => Promise<boolean>;
}

export function ARPreview({ marker, zoom = 1, qrError, onOpenLesson, onClose, onJoinByCode }: Props) {
  // While AR is rendering behind the webview, keep html/body transparent.
  useEffect(() => {
    document.documentElement.classList.add("ar-transparent");
    document.body.classList.add("ar-transparent");
    return () => {
      document.documentElement.classList.remove("ar-transparent");
      document.body.classList.remove("ar-transparent");
    };
  }, []);

  const isDetected = marker !== null;
  const [pillSwapping, setPillSwapping] = useState(false);
  const [pillText, setPillText] = useState<string>(isDetected ? "Page detected" : "Searching…");
  const [active, setActive] = useState<DockKey>("open");
  const [sliderX, setSliderX] = useState(0);

  const dockRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<DockKey, HTMLButtonElement | null>>({
    open: null, decks: null, progress: null, terms: null,
  });

  // Manual code entry modal
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [code, setCode] = useState("");
  const [joining, setJoining] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // Crossfade pill text when detected state flips
  useEffect(() => {
    setPillSwapping(true);
    const t = setTimeout(() => {
      setPillText(isDetected ? "Page detected" : "Searching…");
      setPillSwapping(false);
    }, 220);
    return () => clearTimeout(t);
  }, [isDetected]);

  const positionSlider = () => {
    const btn = btnRefs.current[active];
    const dock = dockRef.current;
    if (!btn || !dock) return;
    const r = btn.getBoundingClientRect();
    const dr = dock.getBoundingClientRect();
    const sliderW = 72;
    setSliderX((r.left - dr.left - 8) + (r.width - sliderW) / 2);
  };

  useLayoutEffect(() => {
    const t = setTimeout(positionSlider, 750);
    const onResize = () => positionSlider();
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(t); window.removeEventListener("resize", onResize); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDetected]);

  useEffect(() => { positionSlider(); }, [active]);

  const handleDockClick = (key: DockKey) => {
    setActive(key);
    if (key === "open" && isDetected) onOpenLesson();
  };

  const handleSubmitCode = async () => {
    if (!code.trim()) {
      setLocalError("Enter a session code.");
      return;
    }
    if (!onJoinByCode) return;
    setJoining(true);
    setLocalError(null);
    const ok = await onJoinByCode(code);
    setJoining(false);
    if (!ok) {
      // qrError prop will surface the message from useAR
      setLocalError(null);
    } else {
      setShowCodeModal(false);
    }
  };

  const showZoom = zoom > 1.05;

  return (
    <div className="arpv arpv-transparent">
      <div className={`edge-glow ${!isDetected ? "active" : ""}`} />
      <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>

      {onJoinByCode && !showCodeModal && (
        <button
          className="enter-code-btn"
          onClick={() => { setShowCodeModal(true); setLocalError(null); }}
          aria-label="Enter session code"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M4 6h16v3H4zM4 11h10v3H4zM4 16h16v3H4z"/>
          </svg>
          <span>Enter code</span>
        </button>
      )}

      {showZoom && (
        <div className="zoom-pill" aria-hidden="true">{zoom.toFixed(1)}×</div>
      )}

      <div className="pulse-stack">
        <div
          className={`pulse-pill lg ${isDetected ? "detected" : "searching"} ${pillSwapping ? "swapping" : ""} anim-grow`}
        >
          <span className="core" />
          <span className="txt">{pillText}</span>
        </div>
        {isDetected && (
          <div className="sub-line anim-grow d1">
            <b>Ready</b> · tap <b>Open</b> to start
          </div>
        )}
        {!isDetected && (
          <div className="sub-line anim-grow d1 hint">
            Pinch to zoom · point at a page or QR code
          </div>
        )}
      </div>

      {isDetected && (
        <div ref={dockRef} className="dock lg anim-grow d2">
          <div
            className="dock-slider"
            style={{ transform: `translateX(${sliderX}px)` }}
          />
          <button
            ref={el => { btnRefs.current.open = el; }}
            className={`dock-btn anim-grow d2 ${active === "open" ? "active" : ""}`}
            onClick={() => handleDockClick("open")}
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v16H5.5A1.5 1.5 0 0 1 4 17.5zM13 3h5.5A1.5 1.5 0 0 1 20 4.5v13a1.5 1.5 0 0 1-1.5 1.5H13z" />
            </svg>
            <div className="lbl">Open</div>
          </button>
          <button
            ref={el => { btnRefs.current.decks = el; }}
            className={`dock-btn anim-grow d3 ${active === "decks" ? "active" : ""}`}
            onClick={() => handleDockClick("decks")}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 2.5 3 6.25l9 3.75 9-3.75z" />
              <path d="M3 11l9 3.75L21 11l-1.5-.6-7.5 3.1-7.5-3.1z" opacity="0.7" />
              <path d="M3 15.5 12 19.25l9-3.75-1.5-.6-7.5 3.1-7.5-3.1z" opacity="0.45" />
            </svg>
            <div className="lbl">Decks</div>
          </button>
          <button
            ref={el => { btnRefs.current.progress = el; }}
            className={`dock-btn anim-grow d4 ${active === "progress" ? "active" : ""}`}
            onClick={() => handleDockClick("progress")}
          >
            <svg viewBox="0 0 24 24">
              <rect x="3" y="13" width="4" height="8" rx="1" />
              <rect x="10" y="8" width="4" height="13" rx="1" />
              <rect x="17" y="4" width="4" height="17" rx="1" />
            </svg>
            <div className="lbl">Progress</div>
          </button>
          <button
            ref={el => { btnRefs.current.terms = el; }}
            className={`dock-btn anim-grow d5 ${active === "terms" ? "active" : ""}`}
            onClick={() => handleDockClick("terms")}
          >
            <svg viewBox="0 0 24 24">
              <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2H18a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 1 5 19.5zM8 7h8v1.6H8zm0 3.2h8v1.6H8z" />
            </svg>
            <div className="lbl">Key Terms</div>
          </button>
        </div>
      )}

      {!isDetected && !showCodeModal && (
        <button className="camera-btn lg cam-in searching" onClick={onClose} aria-label="Scanning">
          <span className="scan-mark">
            <span className="glyph">K</span>
          </span>
        </button>
      )}

      {(qrError || localError) && !showCodeModal && (
        <div className="qr-error-toast">{qrError || localError}</div>
      )}

      {showCodeModal && (
        <div className="code-modal-backdrop" onClick={() => setShowCodeModal(false)}>
          <div className="code-modal" onClick={(e) => e.stopPropagation()}>
            <div className="code-modal-head">
              <div className="code-modal-title">Join by code</div>
              <button className="code-modal-x" onClick={() => setShowCodeModal(false)} aria-label="Close">✕</button>
            </div>
            <label className="code-modal-label">Session code</label>
            <input
              className="code-modal-input code-modal-code"
              type="text"
              placeholder="A3X9K2"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              maxLength={6}
              autoCapitalize="characters"
              autoCorrect="off"
            />
            {(qrError || localError) && (
              <div className="code-modal-error">{qrError || localError}</div>
            )}
            <button
              className="code-modal-submit"
              onClick={handleSubmitCode}
              disabled={joining}
            >
              {joining ? "Joining…" : "Join session"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
