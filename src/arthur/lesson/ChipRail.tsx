import { useEffect, useRef } from "react";

export interface Chip {
  label: string;
  status?: "done" | "active" | "upcoming";
}

interface Props {
  chips: Chip[];
}

/**
 * Locked chip rail from lesson-v7 · centre-snap chunks, fade-until-hover,
 * draggable, auto-centres the active chip, clicking a chip snaps it to centre.
 */
export function ChipRail({ chips }: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const wrap = wrapRef.current;
    if (!rail || !wrap) return;

    const chipEls = [...rail.querySelectorAll<HTMLElement>(".lesson-chip")];
    const active = rail.querySelector<HTMLElement>("[data-active]");

    const updateFocus = () => {
      const railRect = rail.getBoundingClientRect();
      const centreX = railRect.left + railRect.width / 2;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      chipEls.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - centreX);
        if (d < bestDist) { bestDist = d; best = c; }
      });
      chipEls.forEach((c) => c.classList.toggle("focus", c === best));
    };

    const centreActive = (smooth: boolean) => {
      if (!active) return;
      rail.scrollTo({
        left: active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2,
        behavior: smooth ? "smooth" : "auto",
      });
    };

    // initial layout — next frame so scrollWidth is correct
    const raf = requestAnimationFrame(() => {
      centreActive(false);
      updateFocus();
    });

    rail.addEventListener("scroll", updateFocus, { passive: true });

    let down = false, startX = 0, startScroll = 0;
    const onDown = (e: MouseEvent) => {
      down = true;
      startX = e.pageX;
      startScroll = rail.scrollLeft;
      rail.classList.add("grabbing");
      wrap.classList.add("grabbing");
      e.preventDefault();
    };
    const onUp = () => {
      down = false;
      rail.classList.remove("grabbing");
      wrap.classList.remove("grabbing");
    };
    const onMove = (e: MouseEvent) => {
      if (!down) return;
      rail.scrollLeft = startScroll - (e.pageX - startX);
    };
    rail.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    rail.addEventListener("mousemove", onMove);

    const onChipClick = (e: Event) => {
      const c = e.currentTarget as HTMLElement;
      rail.scrollTo({
        left: c.offsetLeft - rail.clientWidth / 2 + c.clientWidth / 2,
        behavior: "smooth",
      });
    };
    chipEls.forEach((c) => c.addEventListener("click", onChipClick));

    return () => {
      cancelAnimationFrame(raf);
      rail.removeEventListener("scroll", updateFocus);
      rail.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      rail.removeEventListener("mousemove", onMove);
      chipEls.forEach((c) => c.removeEventListener("click", onChipClick));
    };
  }, [chips]);

  return (
    <div className="lesson-rail-wrap" ref={wrapRef}>
      <div className="lesson-chip-rail" ref={railRef}>
        <span className="pad" aria-hidden="true" />
        {chips.map((chip, i) => {
          const cls = ["lesson-chip"];
          if (chip.status === "done") cls.push("done");
          return (
            <span
              key={i}
              className={cls.join(" ")}
              data-active={chip.status === "active" ? "" : undefined}
            >
              {chip.label}
            </span>
          );
        })}
        <span className="pad" aria-hidden="true" />
      </div>
    </div>
  );
}
