/**
 * TeachingVideo — locked design from FINALS_v2.
 *
 * Variants (selected via `style` prop, default "inline"):
 *   - "inline" → custom poster + centred play button + bottom control bar
 *                (play/pause, scrubber, time, CC). Click big play to start.
 *   - "loop"   → auto-playing muted ambient clip with a LIVE tag in the corner
 *                and three walking dots ornament. Used for background decoration
 *                / process loops where audio is irrelevant.
 *
 * Backwards compatible — existing usage `{ src, caption, poster }` defaults
 * to the inline player and the bare browser-controls fallback is gone.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

export type VideoStyle = "inline" | "loop";

export interface TeachingVideoProps {
  src: string;
  caption?: string;
  poster?: string;
  /** Optional captions track URL */
  captionsSrc?: string;
  /** Visual variant (default "inline") */
  style?: VideoStyle;
}

export function TeachingVideo(props: TeachingVideoProps) {
  if (props.style === "loop") return <LoopVideo {...props} />;
  return <InlineVideo {...props} />;
}

function fmt(t: number): string {
  if (!isFinite(t) || t < 0) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/*  inline                                                             */
/* ------------------------------------------------------------------ */
function InlineVideo({ src, caption, poster, captionsSrc }: TeachingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackRef = useRef<HTMLTrackElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ccOn, setCcOn] = useState(false);
  const p = usePlayOnMount("tc-vid-frame");

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    setTime(v.currentTime);
    if (v.duration && !duration) setDuration(v.duration);
  }, [duration]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => { /* autoplay blocked or other; noop */ });
    } else {
      v.pause();
    }
  }, []);

  const handlePlay = () => setPlaying(true);
  const handlePause = () => setPlaying(false);
  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (v) setDuration(v.duration || 0);
  };

  const handleScrubClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setTime(v.currentTime);
  };

  const toggleCC = () => {
    const t = trackRef.current;
    if (!t) { setCcOn(false); return; }
    const next = !ccOn;
    setCcOn(next);
    // Toggle the underlying TextTrack mode
    const track = videoRef.current?.textTracks?.[0];
    if (track) track.mode = next ? "showing" : "hidden";
  };

  const pct = duration > 0 ? (time / duration) * 100 : 0;

  return (
    <figure className={p.className} ref={p.ref as React.RefObject<HTMLElement>}>
      <div className={`tc-vid-stage ${playing ? "tc-vid-playing" : ""}`}>
        <video
          ref={videoRef}
          className="tc-vid-el"
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={handlePlay}
          onPause={handlePause}
          onClick={togglePlay}
        >
          {captionsSrc && (
            <track
              ref={trackRef}
              kind="subtitles"
              src={captionsSrc}
              default={ccOn}
              label="Captions"
            />
          )}
          Your browser does not support the video tag.
        </video>
        <button
          type="button"
          className="tc-vid-play"
          onClick={togglePlay}
          aria-label={playing ? "Pause" : "Play"}
        >
          ▶
        </button>
        <div className="tc-vid-controls" aria-hidden={!playing}>
          <button
            type="button"
            className="tc-vid-pp"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <div
            className="tc-vid-scrub"
            onClick={handleScrubClick}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(time)}
            tabIndex={0}
          >
            <span className="tc-vid-scrub-fill" style={{ width: `${pct}%` }} />
            <span className="tc-vid-scrub-thumb" style={{ left: `${pct}%` }} />
          </div>
          <span className="tc-vid-time">
            {fmt(time)} / {fmt(duration)}
          </span>
          {captionsSrc && (
            <button
              type="button"
              className={`tc-vid-cc ${ccOn ? "tc-vid-cc-on" : ""}`}
              onClick={toggleCC}
              aria-pressed={ccOn}
              aria-label="Captions"
            >
              CC
            </button>
          )}
        </div>
      </div>
      {caption && <figcaption className="tc-vid-cap">{caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  loop                                                               */
/* ------------------------------------------------------------------ */
function LoopVideo({ src, caption, poster }: TeachingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const p = usePlayOnMount("tc-loop-frame");

  // Some browsers block autoplay until interaction even when muted; nudge once.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => { /* gracefully fall back to static poster */ });
  }, []);

  return (
    <figure className={p.className} ref={p.ref as React.RefObject<HTMLElement>}>
      <div className="tc-loop-stage">
        <video
          ref={videoRef}
          className="tc-loop-el"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
        />
        <span className="tc-loop-tag">LIVE LOOP</span>
        <span className="tc-loop-dot tc-loop-dot-1" aria-hidden />
        <span className="tc-loop-dot tc-loop-dot-2" aria-hidden />
        <span className="tc-loop-dot tc-loop-dot-3" aria-hidden />
      </div>
      {caption && <figcaption className="tc-vid-cap">{caption}</figcaption>}
    </figure>
  );
}
