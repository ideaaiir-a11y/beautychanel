"use client";

import * as React from "react";
import { Package, Plus, Check, ArrowLeft, Sparkles } from "lucide-react";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

type Bundle = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  productIds: string[];
  discount: number; // percentage
};

const BUNDLES: Bundle[] = [
  {
    id: "b1",
    title: "ست روزانه آرایشی",
    subtitle: "همه چیز برای یک لوک کامل روزانه",
    accent: "#ff4f87",
    productIds: ["p2", "p4", "p6"],
    discount: 0.2,
  },
  {
    id: "b2",
    title: "ست مراقبت پوست لوکس",
    subtitle: "روتین کامل پوستی برای درخشش همیشگی",
    accent: "#ffd85c",
    productIds: ["p3", "p5"],
    discount: 0.15,
  },
  {
    id: "b3",
    title: "ست عطر و آرایش شبانه",
    subtitle: "برای شب‌های خاص و ماندگار",
    accent: "#b95cff",
    productIds: ["p1", "p2", "p3"],
    discount: 0.25,
  },
];

export function BundleDeals() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
          <Package className="h-3.5 w-3.5" />
          ست‌های ویژه
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          با هم بخرید، <span className="text-gradient-gold">بیشتر ذخیره کنید</span>
        </h2>
        <p className="text-sm text-foreground/60">
          ست‌های منتخب با تخفیف ویژه — خرید اقتصادی و هوشمندانه
        </p>
      </div>

      {/* Bundles grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {BUNDLES.map((bundle) => (
          <BundleCard key={bundle.id} bundle={bundle} />
        ))}
      </div>
    </section>
  );
}

function BundleCard({ bundle }: { bundle: Bundle }) {
  const items = bundle.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => !!p);
  const addItem = useCart((s) => s.addItem);
  const { toast } = useToast();
  const [selected, setSelected] = React.useState<Set<string>>(
    new Set(items.map((i) => i.id))
  );

  const originalTotal = items
    .filter((i) => selected.has(i.id))
    .reduce((acc, i) => acc + i.price, 0);
  const discountedTotal = Math.round(originalTotal * (1 - bundle.discount));
  const savings = originalTotal - discountedTotal;

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size > 1) next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const addBundle = () => {
    items
      .filter((i) => selected.has(i.id))
      .forEach((i) => {
        addItem({
          id: i.id,
          name: i.name,
          price: Math.round(i.price * (1 - bundle.discount)),
          image: i.image,
          emoji: i.emoji,
          accent: i.accent,
          category: i.category,
        });
      });
    toast({
      title: "ست به سبد اضافه شد! 🎁",
      description: `${bundle.title} — ${formatToman(discountedTotal)}`,
    });
  };

  return (
    <div
      className="group relative overflow-hidden rounded-[24px] border bg-white/[0.04] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
      style={{
        borderColor: `${bundle.accent}33`,
        boxShadow: `0 8px 32px rgba(0,0,0,0.3)`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${bundle.accent}33`;
        e.currentTarget.style.borderColor = `${bundle.accent}66`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.3)`;
        e.currentTarget.style.borderColor = `${bundle.accent}33`;
      }}
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute -top-12 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full opacity-50 blur-2xl"
        style={{ background: bundle.accent }}
      />

      {/* Header */}
      <div className="relative mb-4 text-center">
        <span
          className="absolute -top-1 right-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
          style={{
            background: bundle.accent,
            boxShadow: `0 0 16px ${bundle.accent}88`,
          }}
        >
          {new Intl.NumberFormat("fa-IR", { style: "percent" }).format(
            bundle.discount
          )}{" "}
          تخفیف
        </span>
        <h3
          className="text-lg font-bold text-white"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          {bundle.title}
        </h3>
        <p className="mt-1 text-xs text-foreground/60">{bundle.subtitle}</p>
      </div>

      {/* Products */}
      <div className="relative mb-4 space-y-2">
        {items.map((p, i) => {
          const isSel = selected.has(p.id);
          return (
            <div key={p.id}>
              {i > 0 && (
                <div className="my-1 flex justify-center">
                  <Plus
                    className="h-3 w-3"
                    style={{ color: bundle.accent }}
                  />
                </div>
              )}
              <button
                onClick={() => toggle(p.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-2 text-right transition-all",
                  isSel
                    ? "border-white/15 bg-white/8"
                    : "border-white/5 bg-white/[0.02] opacity-50"
                )}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                  style={{ background: p.gradient }}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-10 w-10 object-contain"
                    />
                  ) : (
                    <span className="text-xl">{p.emoji}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="line-clamp-1 text-xs font-bold text-white">
                    {p.name}
                  </h4>
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: p.accent }}
                  >
                    {formatToman(
                      Math.round(p.price * (1 - bundle.discount))
                    )}
                  </span>
                </div>
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                    isSel ? "border-transparent text-white" : "border-white/20"
                  )}
                  style={isSel ? { background: bundle.accent } : {}}
                >
                  {isSel && <Check className="h-3 w-3" />}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Total */}
      <div className="relative mb-3 rounded-xl border border-white/8 bg-black/20 p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-foreground/55">قیمت اصلی</span>
          <span className="text-foreground/40 line-through">
            {formatToman(originalTotal)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-bold text-white">مبلغ ست</span>
          <span
            className="text-lg font-bold"
            style={{ color: bundle.accent }}
          >
            {formatToman(discountedTotal)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-bold text-green-400">
          <Sparkles className="h-3 w-3" />
          {formatToman(savings)} صرفه‌جویی
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={addBundle}
        className="group/btn relative flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-bold text-white transition-all hover:scale-[1.02]"
        style={{
          background: `linear-gradient(135deg, ${bundle.accent}, ${bundle.accent}aa)`,
          boxShadow: `0 8px 24px ${bundle.accent}55`,
        }}
      >
        افزودن ست به سبد
        <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
      </button>
    </div>
  );
}
