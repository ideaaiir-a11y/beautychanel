"use client";

import { ChevronLeft, Sparkles } from "lucide-react";
import { categories, accentMap } from "@/data/categories";

export function CategorySection() {
  return (
    <section
      id="categories"
      className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16"
    >
      {/* Section header */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:mb-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl glass neon-pink">
            <Sparkles className="h-5 w-5 text-pink-light" />
          </span>
          <div>
            <h2
              className="text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              دسته‌بندی محصولات
            </h2>
            <p className="text-sm text-foreground/60">
              مجموعه کاملی از محصولات لوکس آرایشی
            </p>
          </div>
        </div>
        <a
          href="#products"
          className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
        >
          مشاهده همه
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </a>
      </div>

      {/* Cards row - horizontal scroll on mobile, grid on desktop */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {categories.map((cat, i) => {
          const accent = accentMap[cat.accent];
          return (
            <article
              key={cat.id}
              className="group relative h-[240px] overflow-hidden rounded-[28px] border bg-white/[0.04] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02]"
              style={{
                borderColor: accent.border,
                boxShadow: `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `${accent.shadow}, 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)`;
                e.currentTarget.style.borderColor = accent.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)`;
                e.currentTarget.style.borderColor = accent.border;
              }}
            >
              {/* Glow blob top */}
              <div
                className="pointer-events-none absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: accent.color }}
              />

              {/* Icon badge */}
              <div className="relative flex items-start justify-between">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
                  style={{
                    background: accent.bg,
                    border: `1px solid ${accent.border}`,
                  }}
                >
                  {cat.emoji}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{ background: accent.bg, color: accent.text }}
                >
                  {cat.productCount}
                </span>
              </div>

              {/* Product visual - real generated image */}
              <div className="relative my-2 flex h-20 items-center justify-center">
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-20 w-20 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <CategoryBottle accent={accent.color} variant={i % 5} />
                )}
              </div>

              {/* Content */}
              <div className="relative">
                <h3
                  className="text-base font-bold text-white sm:text-lg"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  {cat.title}
                </h3>
                <p className="mt-0.5 text-xs text-foreground/55">
                  {cat.description}
                </p>

                {/* CTA */}
                <button
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all hover:gap-2.5"
                  style={{
                    color: accent.text,
                    background: accent.bg,
                    border: `1px solid ${accent.border}`,
                  }}
                >
                  مشاهده
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Stylized cosmetic bottle illustration that adapts color per category. */
function CategoryBottle({
  accent,
  variant,
}: {
  accent: string;
  variant: number;
}) {
  if (variant === 0) {
    // Perfume bottle
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
        <rect x="34" y="6" width="12" height="8" rx="2" fill={accent} opacity="0.8" />
        <rect x="30" y="2" width="20" height="6" rx="2" fill="#1a1421" />
        <rect x="20" y="14" width="40" height="44" rx="6" fill={accent} opacity="0.85" />
        <rect x="20" y="14" width="40" height="44" rx="6" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="26" y="22" width="28" height="14" rx="2" fill="#fff" opacity="0.25" />
        <rect x="30" y="26" width="20" height="2" fill="#fff" opacity="0.6" />
        <rect x="30" y="30" width="14" height="2" fill="#fff" opacity="0.4" />
      </svg>
    );
  }
  if (variant === 1) {
    // Lipstick
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
        <rect x="28" y="30" width="24" height="28" rx="3" fill="#1a1421" />
        <rect x="28" y="30" width="24" height="28" rx="3" fill="none" stroke={accent} strokeWidth="1" opacity="0.6" />
        <path d="M 32 30 L 32 14 Q 40 6 48 14 L 48 30 Z" fill={accent} />
        <path d="M 34 18 Q 40 14 46 18 L 46 28 L 34 28 Z" fill="#fff" opacity="0.3" />
      </svg>
    );
  }
  if (variant === 2) {
    // Compact foundation
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
        <circle cx="40" cy="34" r="22" fill="#1a1421" />
        <circle cx="40" cy="34" r="22" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.7" />
        <circle cx="40" cy="34" r="14" fill={accent} opacity="0.8" />
        <circle cx="36" cy="30" r="4" fill="#fff" opacity="0.4" />
        <rect x="30" y="8" width="20" height="6" rx="2" fill={accent} opacity="0.6" />
      </svg>
    );
  }
  if (variant === 3) {
    // Skincare dropper bottle
    return (
      <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
        <rect x="34" y="4" width="12" height="10" rx="2" fill="#1a1421" />
        <rect x="36" y="0" width="8" height="6" rx="1" fill={accent} />
        <path d="M 24 14 Q 24 12 26 12 L 54 12 Q 56 12 56 14 L 56 56 Q 56 58 54 58 L 26 58 Q 24 58 24 56 Z" fill={accent} opacity="0.8" />
        <path d="M 24 14 Q 24 12 26 12 L 54 12 Q 56 12 56 14 L 56 56 Q 56 58 54 58 L 26 58 Q 24 58 24 56 Z" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="30" y="30" width="20" height="12" rx="2" fill="#fff" opacity="0.25" />
        <rect x="33" y="34" width="14" height="2" fill="#fff" opacity="0.5" />
      </svg>
    );
  }
  // Eyeshadow palette
  return (
    <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
      <rect x="14" y="16" width="52" height="36" rx="4" fill="#1a1421" />
      <rect x="14" y="16" width="52" height="36" rx="4" fill="none" stroke={accent} strokeWidth="1" opacity="0.6" />
      <rect x="20" y="22" width="12" height="10" rx="1" fill={accent} opacity="0.9" />
      <rect x="34" y="22" width="12" height="10" rx="1" fill="#ff4f87" opacity="0.8" />
      <rect x="48" y="22" width="12" height="10" rx="1" fill="#ffd85c" opacity="0.8" />
      <rect x="20" y="36" width="12" height="10" rx="1" fill="#b95cff" opacity="0.8" />
      <rect x="34" y="36" width="12" height="10" rx="1" fill="#00e5ff" opacity="0.7" />
      <rect x="48" y="36" width="12" height="10" rx="1" fill={accent} opacity="0.6" />
    </svg>
  );
}
