import * as React from "react";
import { cn } from "@/lib/utils";

export interface CCLogoProps
  extends React.SVGProps<SVGSVGElement> {
  color?: string;
  strokeWidth?: number;
}

/**
 * Chanel-inspired interlocking "CC" monogram.
 * Two C-shaped arcs that interlock. Drawn as SVG paths so they scale crisply.
 */
export function CCLogo({
  color = "currentColor",
  strokeWidth = 6,
  className,
  ...props
}: CCLogoProps) {
  // Each C is an arc spanning ~250°, opening toward the other C (the center).
  // Left C opens to the right; Right C opens to the left.
  return (
    <svg
      viewBox="0 0 100 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("inline-block", className)}
      aria-hidden="true"
      {...props}
    >
      <g
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      >
        {/* Left C - opens to the right (toward center) */}
        <path
          d="M 34 10 A 22 22 0 1 0 34 54"
          // start at top of left circle, sweep the long way around (CCW, large-arc) to bottom, leaving a gap on the right side
        />
        {/* Right C - opens to the left (toward center), drawn on top so it interlocks */}
        <path
          d="M 66 54 A 22 22 0 1 0 66 10"
          // start at bottom of right circle, sweep the long way around to top, leaving a gap on the left side
        />
      </g>
    </svg>
  );
}
