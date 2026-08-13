"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NeonButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "pink" | "gold" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    { className, variant = "pink", size = "md", children, ...props },
    ref
  ) => {
    const sizeClasses = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
    };

    const variantClasses = {
      pink:
        "btn-pink-gradient rounded-full font-semibold",
      gold:
        "rounded-full font-semibold text-[#1a1421] border border-[rgba(255,216,92,0.6)] [background:linear-gradient(135deg,#ffd85c_0%,#fff06a_100%)] shadow-[0_8px_24px_rgba(255,216,92,0.45),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_12px_32px_rgba(255,216,92,0.6),0_0_30px_rgba(255,216,92,0.4)] hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300",
      ghost:
        "rounded-full font-medium text-foreground/90 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md",
      outline:
        "rounded-full font-medium text-pink-light border border-pink/40 bg-pink/5 hover:bg-pink/10 hover:border-pink/60 transition-all duration-300",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
NeonButton.displayName = "NeonButton";

export { NeonButton };
