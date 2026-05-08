import { useEffect, useRef, useState } from "react";

const WORDS = [
  "Thinking...", "Pondering...", "Reasoning...", "Reflecting...", "Considering...",
  "Analysing...", "Processing...", "Weighing it...", "Piecing it together...",
  "Working it out...", "Tracing it back...", "Making sense of it...",
];
const ORBITS = ["m1", "m2", "m3", "m5", "m6", "m25", "m20", "m19"];
const CHARS = "abcdefghijklmnopqrstuvwxyz".split("");

type Variant = "scramble" | "letterfade";

interface Props {
  variant?: Variant;
}

/**
 * Locked typing loader from loaders-v7.
 * Orbit shuffles between 8 modes every ~2.2–4.2s; word cycles through a 12-word
 * pool with a scramble or letter-fade transition. Word suffixed with "…" baked in.
 */
export function TypingLoader({ variant = "scramble" }: Props) {
  const orbitRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const [initialWord] = useState(() => WORDS[Math.floor(Math.random() * WORDS.length)]);

  // Orbit shuffle
  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    let cancelled = false;

    const pick = () => {
      if (cancelled) return;
      const cur = ORBITS.find((m) => orbit.classList.contains(m));
      let next = cur;
      while (next === cur) next = ORBITS[Math.floor(Math.random() * ORBITS.length)];
      orbit.classList.add("swapping");
      window.setTimeout(() => {
        ORBITS.forEach((m) => orbit.classList.remove(m));
        orbit.classList.add(next!);
        orbit.classList.remove("swapping");
      }, 250);
    };
    const loop = () => {
      if (cancelled) return;
      const delay = 2200 + Math.random() * 2000;
      window.setTimeout(() => {
        pick();
        loop();
      }, delay);
    };
    loop();
    return () => { cancelled = true; };
  }, []);

  // Word transition
  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    let cancelled = false;
    let cur = initialWord;

    const letterSpans = (w: string) =>
      [...w].map((ch) => ch === " "
        ? '<span style="width:.4em">&nbsp;</span>'
        : `<span>${ch}</span>`).join("");
    const applyPopDelays = () => {
      [...el.querySelectorAll<HTMLSpanElement>(":scope > span")].forEach((s, i) => {
        s.style.animationDelay = (i * 0.06) + "s";
      });
    };
    const paint = (w: string) => {
      el.innerHTML = letterSpans(w);
      applyPopDelays();
    };
    const pickWord = (exclude: string) => {
      let n = exclude;
      while (n === exclude) n = WORDS[Math.floor(Math.random() * WORDS.length)];
      return n;
    };

    paint(cur);

    const next = () => {
      if (cancelled) return;
      cur = pickWord(cur);
      if (variant === "scramble") {
        // Rebuild with target chars, animate scramble then settle
        const to = [...cur];
        el.innerHTML = "";
        to.forEach((ch) => {
          const s = document.createElement("span");
          if (ch === " ") {
            s.style.width = ".4em";
            s.innerHTML = "&nbsp;";
          } else {
            s.textContent = ch;
            if (ch !== ".") s.classList.add("scrambling");
          }
          el.appendChild(s);
        });
        applyPopDelays();
        [...el.querySelectorAll<HTMLSpanElement>(":scope > span")].forEach((span, i) => {
          const target = to[i] ?? " ";
          if (target === " " || target === ".") return;
          const ticks = 5 + Math.floor(Math.random() * 4);
          for (let t = 0; t < ticks; t++) {
            window.setTimeout(() => {
              span.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
            }, 35 * t + i * 12);
          }
          window.setTimeout(() => {
            span.textContent = target;
            span.classList.remove("scrambling");
          }, 35 * ticks + i * 12);
        });
      } else {
        // letterfade: fade out old letters L→R, swap, fade in new L→R
        const spans = [...el.querySelectorAll<HTMLSpanElement>(":scope > span")];
        spans.forEach((s, i) => window.setTimeout(() => {
          s.style.opacity = "0";
          s.style.transform = "translateY(8px) scale(0.92)";
        }, i * 28));
        window.setTimeout(() => {
          if (cancelled) return;
          paint(cur);
          const fresh = [...el.querySelectorAll<HTMLSpanElement>(":scope > span")];
          fresh.forEach((s) => {
            s.style.opacity = "0";
            s.style.transform = "translateY(-8px) scale(1.08)";
          });
          fresh.forEach((s, i) => window.setTimeout(() => {
            s.style.opacity = "1";
            s.style.transform = "translateY(0) scale(1)";
          }, i * 28));
        }, spans.length * 28 + 100);
      }
    };
    const loop = () => {
      if (cancelled) return;
      window.setTimeout(() => {
        next();
        loop();
      }, 2800 + Math.random() * 1600);
    };
    loop();

    return () => { cancelled = true; };
  }, [initialWord, variant]);

  return (
    <div className="typing-row">
      <span ref={orbitRef} className="typing-orbit m1">
        <span className="d" />
        <span className="d" />
        <span className="d" />
      </span>
      <span ref={wordRef} className={`typing-word ${variant}`} />
    </div>
  );
}
