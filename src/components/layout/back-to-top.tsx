"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="بازگشت به بالا"
      className={cn(
        "fixed bottom-36 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all duration-300 hover:scale-110 hover:neon-pink lg:bottom-4",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      )}
      style={{
        boxShadow: "0 8px 24px rgba(255, 79, 135, 0.5), 0 0 20px rgba(255, 79, 135, 0.3)",
      }}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
