"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Shield,
  Truck,
  ArrowLeft,
  Bookmark,
  RotateCw,
} from "lucide-react";
import { useCart, cartKey } from "@/lib/cart-store";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CCLogo } from "@/components/ui-custom/cc-logo";

export function CartDrawer() {
  const {
    items,
    savedItems,
    isOpen,
    setOpen,
    increment,
    decrement,
    removeItem,
    total,
    saveForLater,
    moveToCart,
    removeSaved,
  } = useCart();
  const openCheckout = useUI((s) => s.openCheckout);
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

  const totalPrice = total();
  const freeShipThreshold = 5000000;
  const remaining = Math.max(0, freeShipThreshold - totalPrice);
  const progress = Math.min(100, (totalPrice / freeShipThreshold) * 100);

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[70] transition-all duration-300",
        isOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isOpen}
    >
      <div
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      {/* RTL: drawer slides from the right */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
        className={cn(
          "absolute bottom-0 right-0 top-0 flex w-full max-w-[440px] flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        style={{
          background: "rgba(8, 9, 20, 0.97)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 0 60px rgba(255, 79, 135, 0.2)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-pink/20 to-purple/20 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <ShoppingBag className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                سبد خرید
              </h3>
              <span className="text-xs text-foreground/60">
                {items.length === 0
                  ? "خالی است"
                  : `${new Intl.NumberFormat("fa-IR").format(
                      items.reduce((a, i) => a + i.quantity, 0)
                    )} کالا`}
              </span>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div
            className={cn(
              "flex flex-col items-center justify-center gap-4 px-8 text-center",
              savedItems.length === 0 ? "flex-1 py-16" : "py-8"
            )}
          >
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/5">
                <ShoppingBag className="h-10 w-10 text-foreground/30" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
                <CCLogo className="h-6 w-6 text-pink/40" />
              </div>
            </div>
            <div>
              <p className="text-lg font-bold text-white">سبد خرید شما خالی است</p>
              <p className="mt-1 text-sm text-foreground/55">
                محصولات مورد علاقه خود را به سبد اضافه کنید
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="btn-pink-gradient mt-2 inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold"
            >
              شروع خرید
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="border-b border-white/10 px-5 py-3">
              {remaining > 0 ? (
                <p className="text-xs text-foreground/70">
                  با خرید{" "}
                  <span className="font-bold text-pink-light">
                    {formatToman(remaining)}
                  </span>{" "}
                  بیشتر، ارسال رایگان دریافت کنید!
                </p>
              ) : (
                <p className="flex items-center gap-1.5 text-xs font-medium text-green-400">
                  <Truck className="h-3.5 w-3.5" />
                  ارسال این سفارش رایگان است!
                </p>
              )}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-pink to-purple transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:border-white/15"
                >
                  {/* Thumb */}
                  <div
                    className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                    style={{ background: item.accent + "18" }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">{item.emoji}</span>
                    )}
                    <div
                      className="absolute inset-0 rounded-xl"
                      style={{ boxShadow: `inset 0 0 16px ${item.accent}44` }}
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] text-foreground/50">
                          {item.category}
                        </p>
                        <h4 className="text-sm font-bold leading-tight text-white">
                          {item.name}
                        </h4>
                        {item.variantLabel && (
                          <p className="mt-0.5 text-[11px] font-medium text-foreground/60">
                            {item.variantLabel}
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          onClick={() => {
                            saveForLater(cartKey(item));
                            toast({
                              title: "برای بعد ذخیره شد 📌",
                              description: item.name,
                            });
                          }}
                          aria-label="ذخیره برای بعد"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-purple/15 hover:text-purple"
                        >
                          <Bookmark className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => removeItem(cartKey(item))}
                          aria-label="حذف"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-red-500/15 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                        <button
                          onClick={() => increment(cartKey(item))}
                          aria-label="افزایش"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-pink hover:neon-pink"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-bold text-white">
                          {new Intl.NumberFormat("fa-IR").format(item.quantity)}
                        </span>
                        <button
                          onClick={() => decrement(cartKey(item))}
                          aria-label="کاهش"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                      </div>

                      <span
                        className="text-sm font-bold"
                        style={{ color: item.accent }}
                      >
                        {formatToman(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 bg-black/30 p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-foreground/60">جمع کل</span>
                <span className="text-lg font-bold text-white">
                  {formatToman(totalPrice)}
                </span>
              </div>
              <div className="mb-4 flex items-center gap-3 text-[11px] text-foreground/50">
                <span className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-pink-light" />
                  پرداخت امن
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="h-3 w-3 text-pink-light" />
                  ارسال سریع
                </span>
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  openCheckout();
                }}
                className="btn-pink-gradient flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
              >
                تکمیل سفارش
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {/* Saved for later items (shows in both empty and non-empty cart states) */}
        {savedItems.length > 0 && (
          <div className="border-t border-white/10 bg-white/[0.02] px-4 py-4">
            <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-foreground/60">
              <Bookmark className="h-3.5 w-3.5 text-purple" />
              ذخیره شده برای بعد ({new Intl.NumberFormat("fa-IR").format(savedItems.length)})
            </p>
            <div className="space-y-2">
              {savedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-2"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                    style={{ background: item.accent + "18" }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-lg">{item.emoji}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <h5 className="line-clamp-1 text-xs font-bold text-white">
                      {item.name}
                    </h5>
                    {item.variantLabel && (
                      <span className="text-[10px] text-foreground/55">
                        {item.variantLabel}
                      </span>
                    )}
                    <span
                      className="text-[10px] font-bold"
                      style={{ color: item.accent }}
                    >
                      {formatToman(item.price)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      moveToCart(cartKey(item));
                      toast({
                        title: "به سبد اضافه شد ✓",
                        description: item.name,
                      });
                    }}
                    aria-label="انتقال به سبد"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all hover:scale-110 hover:neon-pink"
                  >
                    <RotateCw className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => removeSaved(cartKey(item))}
                    aria-label="حذف"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-red-500/15 hover:text-red-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
