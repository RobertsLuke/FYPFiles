import { useEffect, useRef, useState } from "react";

/**
 * Triggers a CSS-driven entry animation on mount.
 *
 * Returns a `ref` to attach to your container and a `className` that
 * starts as `<base>` and switches to `<base> <playing>` after a double-RAF
 * tick — long enough for the browser to commit the initial (opacity:0 /
 * translated) state before the transition fires.
 *
 * If `playingClass` is omitted it defaults to `<baseClass>-playing`.
 *
 * Pair with CSS rules like:
 *   .tc-x { opacity: 0; transform: translateY(6px); transition: ... }
 *   .tc-x-playing .child { opacity: 1; transform: translateY(0) }
 *   .tc-x-playing .child:nth-child(N) { transition-delay: ... }
 */
export function usePlayOnMount(
  baseClass: string,
  playingClass: string = `${baseClass}-playing`,
): {
  ref: React.RefObject<HTMLDivElement | null>;
  className: string;
} {
  const ref = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setPlaying(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, []);
  return {
    ref,
    className: playing ? `${baseClass} ${playingClass}` : baseClass,
  };
}
