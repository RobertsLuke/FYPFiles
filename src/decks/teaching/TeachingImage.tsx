import "./teaching.css";

interface Props {
  src: string;
  caption: string;
  alt: string;
  attribution?: string;
}

export function TeachingImage({ src, caption, alt, attribution }: Props) {
  return (
    <figure className="teaching-image">
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>
        {caption}
        {attribution && <span className="attribution">{attribution}</span>}
      </figcaption>
    </figure>
  );
}
