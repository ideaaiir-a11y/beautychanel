"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Accent = "pink" | "purple" | "cyan" | "gold" | "yellow" | "blue";

export interface GlassCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  accent?: Accent;
  glow?: boolean;
  strong?: boolean;
}

const accentClassMap: Record<Accent, string> = {
  pink: "neon-pink",
  purple: "neon-purple",
  cyan: "neon-cyan",
  gold: "neon-gold",
  yellow: "neon-yellow",
  blue: "neon-blue",
};

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    { className, accent, glow = false, strong = false, children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          strong ? "glass-strong" : "glass",
          "rounded-3xl",
          glow && accent ? accentClassMap[accent] : undefined,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
