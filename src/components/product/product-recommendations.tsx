"use client";

import { Sparkles, ArrowLeft } from "lucide-react";
import { products, type Product } from "@/data/products";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import Link from "next/link";

export function ProductRecommendations({
  currentProduct,
}: {
  currentProduct: Product;
}) {
  // Recommend products from same category first, then others; exclude current
  const sameCategory = products.filter(
    (p) => p.categoryId === currentProduct.categoryId && p.id !== currentProduct.id
  );
  const others = products.filter(
    (p) => p.categoryId !== currentProduct.categoryId && p.id !== currentProduct.id
  );
  const recommended = [...sameCategory, ...others].slice(0, 4);

  if (recommended.length === 0) return null;

  return (
    <div className="mt-5 border-t border-white/10 pt-5">
      <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-foreground/60">
        <Sparkles className="h-3.5 w-3.5 text-pink-light" />
        ممکن است این محصولات را هم بپسندید
      </p>
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
        {recommended.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group flex w-32 shrink-0 flex-col items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] p-2 text-center transition-all hover:-translate-y-1 hover:border-pink/40 hover:bg-pink/5"
          >
            <div
              className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg"
              style={{ background: p.gradient }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-14 w-14 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <span className="text-3xl">{p.emoji}</span>
              )}
            </div>
            <h4 className="line-clamp-2 text-[10px] font-bold leading-tight text-white">
              {p.name}
            </h4>
            <span
              className="text-[10px] font-bold"
              style={{ color: p.accent }}
            >
              {formatToman(p.price)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
