/**
 * TeachingImage — unified image component with five locked variants.
 *
 * Variants (selected via `style` prop, default "plain"):
 *   - "plain"    → single image + caption row (+ optional attribution meta)
 *   - "row"      → multi-image grid (3-up default, 2-up via `cols={2}`)
 *   - "hotspots" → numbered pulsing dots overlaid at x%/y%; click to reveal
 *                  caption in a tinted block beneath
 *   - "compare"  → side-by-side rounded frames (separate cards with gap),
 *                  each with a label badge top-left and sublabel bottom-right
 *   - "zoom"     → click to scale 1.5× with spring + drop shadow; click again
 *                  to zoom out. "Click to zoom" hint pill top-right
 *
 * Backwards compatible with the original { src, caption, alt, attribution }
 * signature.
 */

import { useState } from "react";
import { usePlayOnMount } from "../../hooks/usePlayOnMount";
import "./teaching.css";

export type ImageStyle = "plain" | "row" | "hotspots" | "compare" | "zoom";

export interface Hotspot {
  /** Horizontal position, 0..100 (percentage of width) */
  x: number;
  /** Vertical position, 0..100 (percentage of height) */
  y: number;
  /** Short label shown inside the dot (usually a number) */
  label: string;
  /** Detail text revealed when the hotspot is activated */
  caption: string;
}

export interface CompareSide {
  src: string;
  alt: string;
  /** Primary label shown top-left */
  label: string;
  /** Secondary label shown bottom-right (e.g. spec / resolution) */
  sublabel?: string;
}

export interface RowImage {
  src: string;
  alt: string;
  /** Short caption shown beneath the cell. */
  caption: string;
}

export interface TeachingImageProps {
  /** Single image source (used by plain/hotspots/compare/zoom). Optional for `row`. */
  src?: string;
  caption?: string;
  alt?: string;
  attribution?: string;

  /** Visual variant (default "plain") */
  style?: ImageStyle;

  /** row: array of cells */
  images?: RowImage[];
  /** row: 2-up or 3-up grid (default 3) */
  cols?: 2 | 3;

  /** hotspots: dots positioned at x%/y% */
  hotspots?: Hotspot[];

  /** compare: right-hand image (src is treated as the left image) */
  right?: CompareSide;
  /** compare: override top-left badge for the left image */
  leftLabel?: string;
  /** compare: override bottom-right badge for the left image */
  leftSublabel?: string;
}

export function TeachingImage(props: TeachingImageProps) {
  const { style = "plain" } = props;
  if (style === "row") return <ImageRow {...props} />;
  if (style === "hotspots") return <ImageHotspots {...props} />;
  if (style === "compare") return <ImageCompare {...props} />;
  if (style === "zoom") return <ImageZoom {...props} />;
  return <ImagePlain {...props} />;
}

/* ------------------------------------------------------------------ */
/*  plain                                                              */
/* ------------------------------------------------------------------ */
function ImagePlain({ src, alt, caption, attribution }: TeachingImageProps) {
  const p = usePlayOnMount("tc-img-frame");
  return (
    <figure className={p.className} ref={p.ref as React.RefObject<HTMLElement>}>
      <div className="tc-img-media">
        {src && <img src={src} alt={alt ?? caption ?? ""} loading="lazy" />}
      </div>
      {(caption || attribution) && (
        <figcaption className="tc-img-cap">
          {caption && <span className="tc-img-ttl">{caption}</span>}
          {attribution && <span className="tc-img-meta">{attribution}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  row (multi-image grid)                                             */
/* ------------------------------------------------------------------ */
function ImageRow({ images = [], cols = 3 }: TeachingImageProps) {
  const p = usePlayOnMount("tc-img-row");
  const colsCls = cols === 2 ? "tc-cols-2" : "";
  return (
    <div className={`${p.className} ${colsCls}`} ref={p.ref}>
      {images.map((img, i) => (
        <figure key={`${img.src}-${i}`} className="tc-img-cell">
          <img src={img.src} alt={img.alt} loading="lazy" />
          <figcaption className="tc-img-cell-cap">{img.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  hotspots                                                           */
/* ------------------------------------------------------------------ */
function ImageHotspots({
  src,
  alt,
  caption,
  hotspots = [],
}: TeachingImageProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const active = activeIdx !== null ? hotspots[activeIdx] : null;
  const p = usePlayOnMount("tc-img-frame");

  return (
    <div className={p.className} ref={p.ref}>
      <div className="tc-img-media">
        {src && <img src={src} alt={alt ?? caption ?? ""} loading="lazy" />}
        {hotspots.map((hs, i) => (
          <button
            key={i}
            type="button"
            className={`tc-img-hotspot ${activeIdx === i ? "tc-img-hotspot-active" : ""}`}
            style={{ top: `${hs.y}%`, left: `${hs.x}%` }}
            onClick={() => setActiveIdx(i)}
            aria-label={`Hotspot ${hs.label}: ${hs.caption}`}
          >
            {hs.label}
          </button>
        ))}
      </div>
      {active ? (
        <div className="tc-img-hs-cap">
          <span className="tc-img-hs-num">{active.label}</span>
          <span className="tc-img-hs-txt">{active.caption}</span>
        </div>
      ) : (
        <div className="tc-img-hs-cap tc-img-hs-empty">
          <span className="tc-img-hs-txt">
            {caption || "Tap a hotspot to learn about each part"}
          </span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  compare                                                            */
/* ------------------------------------------------------------------ */
function ImageCompare({
  src,
  alt,
  caption,
  leftLabel,
  leftSublabel,
  right,
}: TeachingImageProps) {
  const p = usePlayOnMount("tc-img-compare");
  return (
    <div className={p.className} ref={p.ref}>
      <div className="tc-img-compare-half">
        {src && <img src={src} alt={alt ?? caption ?? ""} loading="lazy" />}
        {(leftLabel || caption) && (
          <span className="tc-img-compare-label">
            {leftLabel ?? caption}
          </span>
        )}
        {leftSublabel && (
          <span className="tc-img-compare-sub">{leftSublabel}</span>
        )}
      </div>
      {right && (
        <div className="tc-img-compare-half">
          <img src={right.src} alt={right.alt} loading="lazy" />
          <span className="tc-img-compare-label">{right.label}</span>
          {right.sublabel && (
            <span className="tc-img-compare-sub">{right.sublabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  zoom                                                               */
/* ------------------------------------------------------------------ */
function ImageZoom({ src, alt, caption, attribution }: TeachingImageProps) {
  const [zoomed, setZoomed] = useState(false);
  const p = usePlayOnMount("tc-img-zoom");
  return (
    <div
      className={`${p.className} ${zoomed ? "tc-img-zoomed" : ""}`}
      ref={p.ref}
      onClick={() => setZoomed((z) => !z)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setZoomed((z) => !z);
        }
      }}
    >
      <figure className="tc-img-frame">
        <div className="tc-img-media">
          {src && <img src={src} alt={alt ?? caption ?? ""} loading="lazy" />}
        </div>
        {(caption || attribution) && (
          <figcaption className="tc-img-cap">
            {caption && <span className="tc-img-ttl">{caption}</span>}
            {attribution && <span className="tc-img-meta">{attribution}</span>}
          </figcaption>
        )}
      </figure>
      <span className="tc-img-zoom-hint">
        {zoomed ? "Click to exit" : "Click to zoom"}
      </span>
    </div>
  );
}
