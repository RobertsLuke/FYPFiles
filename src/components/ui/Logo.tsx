import "./Logo.css";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

/**
 * KASM brand mark — single K in a square outline.
 * Inter, Baseline snug. Colour follows `currentColor` so it inverts
 * correctly between light and dark modes.
 */
export function Logo({ size = "md" }: LogoProps) {
  return <span className={`kasm-logo kasm-logo-${size}`} aria-label="KASM">K</span>;
}
