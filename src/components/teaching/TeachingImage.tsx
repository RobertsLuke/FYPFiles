import { useState } from "react";
import "./teaching.css";

interface Props {
  src: string;
  caption: string;
  alt: string;
  attribution?: string;
}

export function TeachingImage({ src, caption, alt, attribution }: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <figure className="teaching-image" onClick={() => setLightboxOpen(true)}>
        <img src={src} alt={alt} loading="lazy" />
        <figcaption>
          {caption}
          {attribution && <span className="attribution">{attribution}</span>}
        </figcaption>
      </figure>

      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={() => setLightboxOpen(false)}>
          <img src={src} alt={alt} />
          <div className="lightbox-caption">{caption}</div>
        </div>
      )}
    </>
  );
}
