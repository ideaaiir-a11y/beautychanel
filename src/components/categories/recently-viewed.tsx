"use client";

import * as React from "react";
import { Clock, ChevronLeft } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import Link from "next/link";

const STORAGE_KEY = "chanel-recently-viewed";

export function useRecentlyViewed() {
  const [ids, setIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const track = React.useCallback((id: string) => {
    setIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 8);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { ids, track };
}

export function RecentlyViewed() {
  const { ids } = useRecentlyViewed();
  const addItem = useCart((s) => s.addItem);
  const openQuickView = useUI((s) => s.openQuickView);

  const recent = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  if (recent.length === 0) return null;

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-8 sm:py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl glass neon-cyan">
            <Clock className="h-5 w-5 text-cyan" style={{ color: "#00e5ff" }} />
          </span>
          <div>
            <h2
              className="text-xl font-bold text-white sm:text-2xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              دیده‌شده‌های اخیر
            </h2>
            <p className="text-xs text-foreground/60">
              محصولات که اخیراً مشاهده کرده‌اید
            </p>
          </div>
        </div>
      </div>

      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
        {recent.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group block w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20 sm:w-52"
          >
            <div
              className="relative mb-2 flex h-28 items-center justify-center overflow-hidden rounded-xl sm:h-32"
              style={{ background: p.gradient }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-24 w-24 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110 sm:h-28 sm:w-28"
                />
              ) : (
                <span className="text-5xl">{p.emoji}</span>
              )}
            </div>
            <p className="text-[10px] text-foreground/50">{p.category}</p>
            <h3 className="line-clamp-1 text-xs font-bold text-white sm:text-sm">
              {p.name}
            </h3>
            <div className="mt-1 flex items-center justify-between">
              <span
                className="text-xs font-bold sm:text-sm"
                style={{ color: p.accent }}
              >
                {formatToman(p.price)}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addItem({
                    id: p.id,
                    name: p.name,
                    price: p.price,
                    image: p.image,
                    emoji: p.emoji,
                    accent: p.accent,
                    category: p.category,
                  });
                }}
                aria-label="افزودن به سبد"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all hover:scale-110 hover:neon-pink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
