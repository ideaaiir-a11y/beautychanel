"use client";

import * as React from "react";
import { SlidersHorizontal, Check, Sparkles, Wand2 } from "lucide-react";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

// Tiered discount: more products in the custom bundle → bigger saving.
const TIERS = [
  { min: 2, discount: 0.1 },
  { min: 3, discount: 0.15 },
  { min: 4, discount: 0.2 },
  { min: 5, discount: 0.25 },
];

function discountFor(count: number) {
  let d = 0;
  for (const t of TIERS) {
    if (count >= t.min) d = t.discount;
  }
  return d;
}

export function CustomBundle() {
  const addItem = useCart((s) => s.addItem);
  const { toast } = useToast();
  // Pre-select two popular products so the builder feels alive on first load.
  const [selected, setSelected] = React.useState<string[]>(["p1", "p2"]);

  const items = selected
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const originalTotal = items.reduce((acc, p) => acc + p.price, 0);
  const discount = discountFor(items.length);
  const discountedTotal = Math.round(originalTotal * (1 - discount));
  const savings = originalTotal - discountedTotal;

  const nextTier = TIERS.find((t) => items.length < t.min);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addBundle = () => {
    if (items.length < 2) {
      toast({
        title: "ست حداقل ۲ محصول نیاز دارد",
        description: "برای ساخت ست سفارشی، دو محصول یا بیشتر انتخاب کنید.",
      });
      return;
    }
    items.forEach((p) => {
      addItem({
        id: p.id,
        name: p.name,
        price: Math.round(p.price * (1 - discount)),
        image: p.image,
        emoji: p.emoji,
        accent: p.accent,
        category: p.category,
      });
    });
    toast({
      title: "ست سفارشی شما ساخته شد! 🎁",
      description: `${items.length} محصول با ${new Intl.NumberFormat("fa-IR", {
        style: "percent",
      }).format(discount)} تخفیف — ${formatToman(discountedTotal)}`,
    });
  };

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
          <Wand2 className="h-3.5 w-3.5" />
          ست دلخواه شما
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          ست خودتان را <span className="text-gradient-pink">بسازید</span>
        </h2>
        <p className="text-sm text-foreground/60">
          محصولات دلخواه را انتخاب کنید — هرچه بیشتر، تخفیف بیشتر
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        {/* Product picker */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {products.map((p) => {
            const isSel = selected.includes(p.id);
            const disabled = p.soldOut && !isSel;
            return (
              <button
                key={p.id}
                type="button"
                disabled={disabled}
                onClick={() => toggle(p.id)}
                className={cn(
                  "group relative flex flex-col rounded-2xl border p-2.5 text-right transition-all",
                  isSel
                    ? "border-pink/60 bg-pink/10 -translate-y-1"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:-translate-y-1",
                  disabled && "cursor-not-allowed opacity-40"
                )}
              >
                <span
                  className={cn(
                    "absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                    isSel
                      ? "border-transparent bg-pink text-white"
                      : "border-white/25"
                  )}
                >
                  {isSel && <Check className="h-3 w-3" />}
                </span>
                {p.soldOut && (
                  <span className="absolute right-2 top-2 rounded-full bg-red-500/20 px-1.5 py-0.5 text-[9px] font-bold text-red-400">
                    ناموجود
                  </span>
                )}
                <div
                  className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl"
                  style={{ background: p.gradient }}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-16 w-16 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <span className="text-4xl">{p.emoji}</span>
                  )}
                </div>
                <h4 className="mt-2 line-clamp-2 text-[12px] font-bold leading-tight text-white">
                  {p.name}
                </h4>
                <span
                  className="mt-1 text-[12px] font-bold"
                  style={{ color: p.accent }}
                >
                  {formatToman(p.price)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Summary card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div
            className="relative overflow-hidden rounded-[24px] border bg-white/[0.04] p-5 backdrop-blur-xl"
            style={{
              borderColor: `${"#ff4f87"}33`,
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <div
              className="pointer-events-none absolute -top-12 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full opacity-50 blur-2xl"
              style={{ background: "#ff4f87" }}
            />
            <div className="relative mb-4 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-pink-light" />
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                ست شما
              </h3>
            </div>

            {/* Selected chips */}
            <div className="relative mb-3 flex min-h-[2rem] flex-wrap gap-1.5">
              {items.length === 0 && (
                <span className="text-xs text-foreground/50">
                  هنوز محصولی انتخاب نشده است
                </span>
              )}
              {items.map((p) => (
                <span
                  key={p.id}
                  className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-2 text-[11px] text-foreground/80"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-full"
                    style={{ background: p.gradient }}
                  >
                    {p.image ? (
                      <img src={p.image} alt="" className="h-4 w-4 object-contain" />
                    ) : (
                      <span className="text-xs">{p.emoji}</span>
                    )}
                  </span>
                  {p.name}
                  <button
                    type="button"
                    onClick={() => toggle(p.id)}
                    aria-label="حذف"
                    className="text-foreground/40 transition-colors hover:text-pink-light"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>

            {/* Totals */}
            <div className="relative space-y-1.5 rounded-xl border border-white/8 bg-black/20 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-foreground/55">قیمت اصلی</span>
                <span
                  className={cn(
                    "text-foreground/70",
                    discount > 0 && "line-through"
                  )}
                >
                  {formatToman(originalTotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">مبلغ ست</span>
                  <span className="text-lg font-bold text-pink-light">
                    {formatToman(discountedTotal)}
                  </span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-green-400">
                  <Sparkles className="h-3 w-3" />
                  {formatToman(savings)} صرفه‌جویی (
                  {new Intl.NumberFormat("fa-IR", { style: "percent" }).format(
                    discount
                  )}
                  )
                </div>
              )}
            </div>

            {/* Tier hint */}
            <p className="relative mt-2 text-center text-[11px] text-foreground/50">
              {nextTier
                ? `یک محصول دیگر اضافه کنید تا ${new Intl.NumberFormat(
                    "fa-IR",
                    { style: "percent" }
                  ).format(nextTier.discount)} تخفیف بگیرید`
                : "حداکثر تخفیف ست فعال شد ✨"}
            </p>

            {/* CTA */}
            <button
              type="button"
              onClick={addBundle}
              disabled={items.length < 2}
              className="group/btn relative mt-3 flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-bold text-white transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
              style={{
                background: "linear-gradient(135deg, #ff4f87, #ff4f87aa)",
                boxShadow: "0 8px 24px #ff4f8755",
              }}
            >
              افزودن ست به سبد
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
