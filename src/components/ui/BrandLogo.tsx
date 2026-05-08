import "./BrandLogo.css";

/**
 * Three lockups of the KASM brand, all Extra-bold geometry:
 *   - `k`       — single K in a square (smallest / narrow viewports)
 *   - `ka-sm`   — KA / SM stacked square (mid viewports)
 *   - `kasm`    — full KASM wordmark in a rectangle (wide viewports)
 *
 * Colour is inherited (currentColor) so the mark adapts to light / dark.
 */
interface BrandLogoProps {
  variant: "k" | "ka-sm" | "kasm";
  className?: string;
}

export function BrandLogo({ variant, className }: BrandLogoProps) {
  const cls = `kw-brand kw-brand-${variant}${className ? ` ${className}` : ""}`;
  if (variant === "k") return <span className={cls} aria-label="KASM">K</span>;
  if (variant === "ka-sm") {
    return (
      <span className={cls} aria-label="KASM">
        <span>KA</span>
        <span>SM</span>
      </span>
    );
  }
  return <span className={cls} aria-label="KASM">KASM</span>;
}

/**
 * Responsive — renders the right lockup for the current viewport width.
 * All three are in the DOM; CSS hides the two that aren't in use so there's
 * no layout flicker at breakpoints.
 */
export function ResponsiveBrand() {
  return (
    <span className="kw-brand-responsive">
      <BrandLogo variant="k" />
      <BrandLogo variant="ka-sm" />
      <BrandLogo variant="kasm" />
    </span>
  );
}
