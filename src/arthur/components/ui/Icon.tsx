import type { CSSProperties } from "react";

/**
 * Icons keyed by SF Symbol names.
 * Today we render SVG paths that match the SF Symbol shape.
 * On iOS we can later swap to native SF Symbols via a Capacitor bridge —
 * call sites don't change.
 */
export type IconName =
  | "house.fill"
  | "books.vertical.fill"
  | "rectangle.stack.fill"
  | "chart.bar.fill"
  | "camera.fill"
  | "person.crop.circle.fill"
  | "magnifyingglass"
  | "line.3.horizontal.decrease.circle"
  | "chevron.right"
  | "chevron.left"
  | "gear"
  | "bell.fill"
  | "flame.fill"
  | "clock.fill"
  | "calendar"
  | "building.2"
  | "play.fill"
  | "arrow.triangle.2.circlepath"
  | "xmark";

const PATHS: Record<IconName, string> = {
  "house.fill":
    "M3 11 12 4l9 7v8.5A1.5 1.5 0 0 1 19.5 21h-5v-7h-5v7h-5A1.5 1.5 0 0 1 3 19.5z",
  "books.vertical.fill":
    "M4 4.5A1.5 1.5 0 0 1 5.5 3H11v18H5.5A1.5 1.5 0 0 1 4 19.5zM13 3h5.5A1.5 1.5 0 0 1 20 4.5v15a1.5 1.5 0 0 1-1.5 1.5H13z",
  "rectangle.stack.fill":
    "M12 2.5 3 6.25l9 3.75 9-3.75zM3 11l9 3.75L21 11l-1.5-.6-7.5 3.1-7.5-3.1zM3 15.5 12 19.25l9-3.75-1.5-.6-7.5 3.1-7.5-3.1z",
  "chart.bar.fill":
    "M3 13h4v8H3zm7-5h4v13h-4zm7-4h4v17h-4z",
  "camera.fill":
    "M9 3.5 7.5 5.5H4A1.5 1.5 0 0 0 2.5 7v11A1.5 1.5 0 0 0 4 19.5h16A1.5 1.5 0 0 0 21.5 18V7A1.5 1.5 0 0 0 20 5.5h-3.5L15 3.5zM12 8.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9m0 1.8a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4",
  "person.crop.circle.fill":
    "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 16a8 8 0 0 1-6.2-2.9c.8-2 3.3-3.1 6.2-3.1s5.4 1.1 6.2 3.1A8 8 0 0 1 12 22",
  "magnifyingglass":
    "M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15m0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11m6.1 10.6 4.4 4.4-1.4 1.4-4.4-4.4z",
  "line.3.horizontal.decrease.circle":
    "M3 5h18v2l-7 7v6l-4-2v-4L3 7z",
  "chevron.right":
    "M9 5l7 7-7 7",
  "chevron.left":
    "M15 5l-7 7 7 7",
  "gear":
    "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8m10 4a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  "bell.fill":
    "M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2m6-6V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1z",
  "flame.fill":
    "M13 2s-1 3.5-3 5S6.5 10 6.5 13.5A5.5 5.5 0 0 0 12 19a5.5 5.5 0 0 0 5.5-5.5C17.5 9 14 7 13 2",
  "clock.fill":
    "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m-.5 5v5.25l4.5 2.67-.75 1.23L10.5 13V7z",
  "calendar":
    "M7 2v2H4a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3V2h-2v2H9V2zm-2 8h14v9H5z",
  "building.2":
    "M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
  "play.fill":
    "M8 5l12 7-12 7z",
  "arrow.triangle.2.circlepath":
    "M12 4V1L8 5l4 4V6a6 6 0 0 1 6 6h2a8 8 0 0 0-8-8M6 12a6 6 0 0 1 6-6V4a8 8 0 0 0-8 8H6m0 0l4 4v-3h2v-2H6z",
  "xmark":
    "M6 6l12 12M18 6L6 18",
};

const STROKE_ONLY: Partial<Record<IconName, boolean>> = {
  "chevron.right": true,
  "chevron.left": true,
  "line.3.horizontal.decrease.circle": false,
  "xmark": true,
  "building.2": true,
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}

export function Icon({ name, size = 22, color, className, style, ...rest }: IconProps) {
  const path = PATHS[name];
  const stroke = STROKE_ONLY[name];
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      style={style}
      fill={stroke ? "none" : "currentColor"}
      stroke={stroke ? "currentColor" : "none"}
      strokeWidth={stroke ? 1.8 : undefined}
      strokeLinecap={stroke ? "round" : undefined}
      strokeLinejoin={stroke ? "round" : undefined}
      color={color}
      aria-hidden={!rest["aria-label"]}
      {...rest}
    >
      <path d={path} />
    </svg>
  );
}
