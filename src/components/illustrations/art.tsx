import type { ReactNode } from "react";

/**
 * A flat drawing on a 640 × 420 canvas. On a phone it shows at half size, so keep
 * text at 26 units or larger. Colours come from the --art-* values in globals.css.
 */
export function Art({
  label,
  ground,
  children,
}: {
  label: string;
  ground: string;
  children: ReactNode;
}) {
  return (
    <svg className="art" viewBox="0 0 640 420" role="img" aria-label={label}>
      <rect width="640" height="420" fill={ground} />
      {children}
    </svg>
  );
}

/** Grey bars that stand in for lines of text. */
export function Lines({
  x,
  y,
  widths,
  gap = 22,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
}) {
  return (
    <g fill="var(--art-line)">
      {widths.map((width, index) => (
        <rect key={index} x={x} y={y + index * gap} width={width} height="9" />
      ))}
    </g>
  );
}
