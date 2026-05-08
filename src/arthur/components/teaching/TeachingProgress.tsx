import { useEffect, useRef, useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

interface Props {
  current: number;
  total: number;
  label?: string;
}

/** Locked from FINALS_v2 — label/rail fade in, then bar grows + counter ticks. */
export function TeachingProgress({ current, total, label }: Props) {
  const targetPct = total > 0 ? Math.round((current / total) * 100) : 0;
  const [animPct, setAnimPct] = useState(0);
  const barRef = useRef<HTMLSpanElement>(null);
  const p = usePlayOnMount("tc-progress");

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const dur = 1400;
    bar.style.transition = "none";
    bar.style.width = "0%";
    void bar.offsetWidth;
    bar.style.transition = `width ${dur}ms cubic-bezier(.4,0,.2,1)`;
    bar.style.width = targetPct + "%";

    let raf = 0;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setAnimPct(Math.round(targetPct * ease(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setAnimPct(targetPct);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetPct]);

  return (
    <div className={p.className} ref={p.ref}>
      <div className="tc-progress-label">
        <span>{label ?? "Progress"}</span>
        <span className="tc-progress-pct">{animPct}%</span>
      </div>
      <div className="tc-progress-rail"><span ref={barRef} /></div>
    </div>
  );
}
