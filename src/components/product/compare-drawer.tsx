"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  GitCompare,
  Check,
  Minus,
  Trash2,
  ShoppingBag,
  Heart,
  Share2,
} from "lucide-react";
import { useCompare, MAX_COMPARE_ITEMS } from "@/lib/compare-store";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { formatToman } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function CompareDrawer() {
  const { items, isOpen, setOpen, removeItem, clear } = useCompare();
  const addItem = useCart((s) => s.addItem);
  const { toggleItem: toggleWish, has } = useWishlist();
  const { toast } = useToast();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, setOpen]);

  if (!mounted) return null;

  const rows: { label: string; render: (p: (typeof items)[number]) => React.ReactNode }[] = [
    {
      label: "دسته",
      render: (p) => <span className="text-xs text-foreground/70">{p.category}</span>,
    },
    {
      label: "قیمت",
      render: (p) => (
        <span className="text-sm font-bold" style={{ color: p.accent }}>
          {formatToman(p.price)}
        </span>
      ),
    },
    {
      label: "امتیاز",
      render: (p) => (
        <span className="text-xs font-bold text-[#ffd85c]">
          ★ {new Intl.NumberFormat("fa-IR").format(p.rating)}
        </span>
      ),
    },
    {
      label: "حجم",
      render: (p) => <span className="text-xs text-foreground/70">{p.volume}</span>,
    },
    {
      label: "تخفیف",
      render: (p) =>
        p.oldPrice ? (
          <span className="text-xs font-bold text-green-400">
            {new Intl.NumberFormat("fa-IR").format(
              Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
            )}
            ٪
          </span>
        ) : (
          <Minus className="mx-auto h-4 w-4 text-foreground/30" />
        ),
    },
    {
      label: "ویژگی‌ها",
      render: (p) => (
        <ul className="space-y-1">
          {p.features.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-1 text-[10px] text-foreground/65"
            >
              <Check className="h-3 w-3" style={{ color: p.accent }} />
              {f}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[75] transition-all duration-300",
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isOpen}
    >
      <div
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="مقایسه محصولات"
        className={cn(
          "absolute bottom-0 left-0 right-0 top-[5vh] mx-auto w-full max-w-5xl overflow-hidden rounded-t-[28px] transition-all duration-300",
          isOpen ? "translate-y-0" : "translate-y-full"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.98)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-purple/15 to-pink/15 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple to-pink neon-purple">
              <GitCompare className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                مقایسه محصولات
              </h3>
              <span className="text-xs text-foreground/55">
                {items.length} از {new Intl.NumberFormat("fa-IR").format(MAX_COMPARE_ITEMS)} محصول
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={async () => {
                  const url = `${window.location.origin}/?compare=${items
                    .map((p) => p.id)
                    .join(",")}`;
                  try {
                    await navigator.clipboard.writeText(url);
                    toast({
                      title: "لینک مقایسه کپی شد ✓",
                      description: "می‌توانید آن را با دوستان خود به اشتراک بگذارید.",
                    });
                  } catch {
                    toast({
                      title: "خطا در کپی لینک",
                      description: "لطفاً لینک را دستی کپی کنید.",
                      variant: "destructive",
                    });
                  }
                }}
                aria-label="اشتراک‌گذاری مقایسه"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            )}
            {items.length > 0 && (
              <button
                onClick={clear}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-foreground/70 transition-all hover:bg-red-500/15 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                پاک کردن
              </button>
            )}
            <button
              onClick={() => setOpen(false)}
              aria-label="بستن"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-h-[calc(100vh-180px)] overflow-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
                <GitCompare className="h-9 w-9 text-foreground/30" />
              </div>
              <p className="text-sm font-bold text-white">
                لیست مقایسه شما خالی است
              </p>
              <p className="text-xs text-foreground/55">
                با کلیک روی آیکون مقایسه، محصولات را برای مقایسه اضافه کنید
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                {/* Product headers */}
                <thead>
                  <tr>
                    <th className="sticky right-0 z-10 w-24 bg-[#0D0E1B]/95 p-3 text-right align-top backdrop-blur-md">
                      <span className="text-xs font-medium text-foreground/50">
                        محصول
                      </span>
                    </th>
                    {items.map((p) => (
                      <th key={p.id} className="w-48 p-3 align-top">
                        <div className="relative">
                          <button
                            onClick={() => removeItem(p.id)}
                            aria-label="حذف"
                            className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-foreground/50 transition-all hover:bg-red-500/15 hover:text-red-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <div
                            className="mx-auto mb-2 flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl"
                            style={{ background: p.gradient }}
                          >
                            {p.image ? (
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-20 w-20 object-contain"
                              />
                            ) : (
                              <span className="text-4xl">{p.emoji}</span>
                            )}
                          </div>
                          <p className="text-center text-xs font-bold text-white">
                            {p.name}
                          </p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                {/* Comparison rows */}
                <tbody>
                  {rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-t border-white/8"
                    >
                      <td className="sticky right-0 z-10 bg-[#0D0E1B]/95 p-3 text-right backdrop-blur-md">
                        <span className="text-xs font-medium text-foreground/60">
                          {row.label}
                        </span>
                      </td>
                      {items.map((p) => (
                        <td
                          key={p.id}
                          className="p-3 text-center align-top"
                        >
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {/* Action row */}
                  <tr className="border-t border-white/8">
                    <td className="sticky right-0 z-10 bg-[#0D0E1B]/95 p-3 backdrop-blur-md">
                      <span className="text-xs font-medium text-foreground/60">
                        اقدام
                      </span>
                    </td>
                    {items.map((p) => (
                      <td key={p.id} className="p-3">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => {
                              addItem({
                                id: p.id,
                                name: p.name,
                                price: p.price,
                                image: p.image,
                                emoji: p.emoji,
                                accent: p.accent,
                                category: p.category,
                              });
                              toast({
                                title: "به سبد اضافه شد ✓",
                                description: p.name,
                              });
                            }}
                            aria-label="افزودن به سبد"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all hover:scale-110 hover:neon-pink"
                          >
                            <ShoppingBag className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              toggleWish({
                                id: p.id,
                                name: p.name,
                                price: p.price,
                                image: p.image,
                                emoji: p.emoji,
                                accent: p.accent,
                                category: p.category,
                              });
                              toast({
                                title: has(p.id)
                                  ? "از علاقه‌مندی حذف شد"
                                  : "به علاقه‌مندی اضافه شد ♥",
                                description: p.name,
                              });
                            }}
                            aria-label="افزودن به علاقه‌مندی"
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-full border transition-all",
                              has(p.id)
                                ? "border-pink/50 bg-pink/20 text-pink"
                                : "border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10"
                            )}
                          >
                            <Heart
                              className={cn("h-4 w-4", has(p.id) && "fill-current")}
                            />
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
