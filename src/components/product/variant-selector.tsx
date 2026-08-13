"use client";

import * as React from "react";
import { Check, Ruler } from "lucide-react";
import type { Product } from "@/data/products";
import { formatToman } from "@/lib/format";
import { SizeGuideModal } from "@/components/product/size-guide-modal";
import { cn } from "@/lib/utils";

export function VariantSelector({
  product,
  type,
  selectedIdx = 0,
  onSelect,
}: {
  product: Product;
  type: "shades" | "sizes";
  selectedIdx?: number;
  onSelect?: (idx: number) => void;
}) {
  const list = type === "shades" ? product.shades! : product.sizes!;
  const [guideOpen, setGuideOpen] = React.useState(false);

  const handleSelect = (i: number) => {
    onSelect?.(i);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-foreground/60">
          {type === "shades" ? "رنگ:" : "سایز:"}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-white">
            {type === "shades"
              ? (list as { name: string }[])[selectedIdx].name
              : (list as { label: string }[])[selectedIdx].label}
          </span>
          <button
            onClick={() => setGuideOpen(true)}
            className="flex items-center gap-1 text-[10px] text-pink-light transition-colors hover:text-pink"
          >
            <Ruler className="h-3 w-3" />
            راهنما
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {type === "shades"
          ? (list as { name: string; color: string }[]).map((s, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                aria-label={s.name}
                title={s.name}
                className={cn(
                  "relative h-9 w-9 rounded-full border-2 transition-all",
                  selectedIdx === i
                    ? "scale-110 border-white"
                    : "border-white/20 hover:border-white/50"
                )}
                style={{ background: s.color }}
              >
                {selectedIdx === i && (
                  <Check className="absolute inset-0 m-auto h-4 w-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
                )}
              </button>
            ))
          : (list as { label: string; price?: number }[]).map((s, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={cn(
                  "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                  selectedIdx === i
                    ? "border-pink/50 bg-pink/10 text-white neon-pink"
                    : "border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10"
                )}
              >
                {s.label}
                {s.price && (
                  <span className="text-[10px] text-foreground/50">
                    {formatToman(s.price)}
                  </span>
                )}
              </button>
            ))}
      </div>

      <SizeGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        type={type}
      />
    </div>
  );
}
