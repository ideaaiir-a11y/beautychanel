"use client";

import * as React from "react";
import { Flame, ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import Link from "next/link";

function useCountdown(targetMs: number) {
  // Start as null so SSR and first client render match; real time is read
  // only after mount, avoiding a server/client hydration mismatch.
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, targetMs - (now ?? targetMs));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  const fa = (n: number) => new Intl.NumberFormat("fa-IR", {
    minimumIntegerDigits: 2,
  }).format(n);
  return { hours: fa(hours), minutes: fa(minutes), seconds: fa(seconds) };
}

export function FlashDeal() {
  // Target: end of today
  const [target] = React.useState(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  });
  const { hours, minutes, seconds } = useCountdown(target);
  const addItem = useCart((s) => s.addItem);
  const openQuickView = useUI((s) => s.openQuickView);

  // Pick top 4 discounted products (those with oldPrice)
  const deals = products.filter((p) => p.oldPrice).slice(0, 4);

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      <div
        className="relative overflow-hidden rounded-[28px] border p-6 sm:p-8"
        style={{
          background:
            "linear-gradient(120deg, rgba(255,79,135,0.12) 0%, rgba(255,216,92,0.10) 50%, rgba(185,92,255,0.10) 100%)",
          borderColor: "rgba(255,216,92,0.25)",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-pink/30 blur-3xl" />

        {/* Header row */}
        <div className="relative mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <Flame className="h-6 w-6 text-white" />
            </span>
            <div>
              <h2
                className="text-xl font-bold text-white sm:text-2xl"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                پیشنهاد ویژه لحظه‌ای
              </h2>
              <p className="text-xs text-foreground/60 sm:text-sm">
                فرصت محدود — تا پایان روز
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2">
            {[
              { v: hours, l: "ساعت" },
              { v: minutes, l: "دقیقه" },
              { v: seconds, l: "ثانیه" },
            ].map((t, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-lg font-bold text-white tabular-nums sm:h-14 sm:w-14 sm:text-xl"
                    style={{ boxShadow: "inset 0 0 16px rgba(255,79,135,0.2)" }}
                  >
                    {t.v}
                  </span>
                  <span className="mt-1 text-[9px] text-foreground/50 sm:text-[10px]">
                    {t.l}
                  </span>
                </div>
                {i < 2 && (
                  <span className="-mt-4 text-lg font-bold text-pink">:</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Deals grid */}
        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {deals.map((p) => {
            const discount = p.oldPrice
              ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
              : 0;
            return (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                {/* Discount badge */}
                <span className="absolute right-2 top-2 z-10 flex h-9 w-9 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-pink-500 text-white neon-pink">
                  <span className="text-[8px] font-bold leading-none">٪</span>
                  <span className="text-xs font-bold leading-none">
                    {new Intl.NumberFormat("fa-IR").format(discount)}
                  </span>
                </span>

                {/* Image */}
                <div
                  className="relative mb-2 flex h-24 items-center justify-center overflow-hidden rounded-xl"
                  style={{ background: p.gradient }}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-20 w-20 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <span className="text-5xl">{p.emoji}</span>
                  )}
                </div>

                {/* Info */}
                <h3 className="line-clamp-1 text-xs font-bold text-white sm:text-sm">
                  {p.name}
                </h3>
                <div className="mt-1 flex items-center gap-1.5">
                  {p.oldPrice && (
                    <span className="text-[10px] text-foreground/40 line-through">
                      {formatToman(p.oldPrice)}
                    </span>
                  )}
                  <span
                    className="text-xs font-bold sm:text-sm"
                    style={{ color: p.accent }}
                  >
                    {formatToman(p.price)}
                  </span>
                </div>

                {/* Add button */}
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
                  className="mt-2 flex h-8 w-full items-center justify-center gap-1 rounded-full bg-gradient-to-l from-pink to-purple text-[11px] font-bold text-white transition-all hover:scale-105 hover:neon-pink"
                >
                  افزودن به سبد
                  <ArrowLeft className="h-3 w-3" />
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
