"use client";

import { Flame, TrendingUp, ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import Link from "next/link";

export function TrendingNow() {
  const openQuickView = useUI((s) => s.openQuickView);

  // Sort by reviews (most popular) for trending
  const trending = [...products]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 6);

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
          <Flame className="h-3.5 w-3.5 animate-pulse" />
          داغ‌ترین‌ها
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          همین حالا <span className="text-gradient-pink">ترند</span> است
        </h2>
        <p className="text-sm text-foreground/60">
          محصولات پرطرفدار که همه الان دارن می‌خرن
        </p>
      </div>

      {/* Trending grid - horizontal scroll on mobile, grid on desktop */}
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
        {trending.map((p, i) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group relative block w-40 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-all hover:-translate-y-2 hover:border-white/20 lg:w-auto"
          >
            {/* Rank badge */}
            <span className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-xs font-bold text-white neon-pink">
              {new Intl.NumberFormat("fa-IR").format(i + 1)}
            </span>

            {/* Image */}
            <div
              className="relative mb-2 flex h-28 items-center justify-center overflow-hidden rounded-xl"
              style={{ background: p.gradient }}
            >
              <div
                className="absolute -top-6 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full opacity-50 blur-2xl"
                style={{ background: p.accent }}
              />
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="relative z-[1] h-24 w-24 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <span className="relative z-[1] text-5xl">{p.emoji}</span>
              )}
            </div>

            {/* Info */}
            <p className="text-[10px] text-foreground/50">{p.category}</p>
            <h3 className="line-clamp-1 text-xs font-bold text-white">
              {p.name}
            </h3>
            <div className="mt-1 flex items-center justify-between">
              <span
                className="text-xs font-bold"
                style={{ color: p.accent }}
              >
                {formatToman(p.price)}
              </span>
              <span className="flex items-center gap-0.5 text-[10px] text-foreground/50">
                <TrendingUp className="h-2.5 w-2.5 text-green-400" />
                {new Intl.NumberFormat("fa-IR").format(p.reviews)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
