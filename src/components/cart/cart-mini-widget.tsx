"use client";

import * as React from "react";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

export function CartMiniWidget() {
  const { items, total, count, setOpen } = useCart();
  const [mounted, setMounted] = React.useState(false);
  const [bump, setBump] = React.useState(false);
  const prevCount = React.useRef(0);

  React.useEffect(() => setMounted(true), []);

  // Bump animation when count increases
  React.useEffect(() => {
    if (!mounted) return;
    const c = count();
    if (c > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 600);
      prevCount.current = c;
      return () => clearTimeout(t);
    }
    prevCount.current = c;
  }, [items, count, mounted]);

  if (!mounted) return null;

  const c = count();
  const t = total();
  if (c === 0) return null;

  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="مشاهده سبد خرید"
      className={cn(
        "group fixed bottom-20 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-pink/40 bg-[#0D0E1B]/90 px-4 py-2.5 backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-pink/60 lg:bottom-6",
        bump && "animate-bump"
      )}
      style={{
        boxShadow:
          "0 8px 32px rgba(0,0,0,0.5), 0 0 24px rgba(255, 79, 135, 0.35)",
      }}
    >
      {/* Icon + count */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white">
        <ShoppingBag className="h-4 w-4" />
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9px] font-bold text-pink">
          {new Intl.NumberFormat("fa-IR").format(c)}
        </span>
      </span>

      {/* Total */}
      <div className="flex flex-col items-start leading-tight">
        <span className="text-[10px] text-foreground/55">سبد خرید</span>
        <span className="text-sm font-bold text-white">
          {formatToman(t)}
        </span>
      </div>

      {/* Arrow */}
      <span className="flex items-center gap-1 text-xs font-medium text-pink-light">
        مشاهده
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
      </span>

      <style jsx>{`
        @keyframes bump {
          0%,
          100% {
            transform: translateX(-50%) scale(1);
          }
          30% {
            transform: translateX(-50%) scale(1.08);
          }
          60% {
            transform: translateX(-50%) scale(0.97);
          }
        }
        .animate-bump {
          animation: bump 0.6s ease-out;
        }
      `}</style>
    </button>
  );
}
