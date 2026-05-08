import "./teaching.css";

interface Props {
  src: string;
  caption: string;
  poster?: string;
}

export function TeachingVideo({ src, caption, poster }: Props) {
  return (
    <figure className="teaching-video">
      <video controls preload="metadata" poster={poster}>
        <source src={src} />
      </video>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
