"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Heart,
  ArrowLeft,
  Share2,
} from "lucide-react";
import { useWishlist, wishlistKey } from "@/lib/wishlist-store";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

export function WishlistDrawer() {
  const { items, isOpen, setOpen, removeItem } = useWishlist();
  const addItem = useCart((s) => s.addItem);
  const { toast } = useToast();
  const [mounted, setMounted] = React.useState(false);

  const shareWishlist = async () => {
    const ids = items.map((i) => i.id).join(",");
    const url = `${window.location.origin}/?wishlist=${ids}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "لینک علاقه‌مندی‌ها کپی شد ✓",
        description: "می‌توانید آن را با دوستان خود به اشتراک بگذارید.",
      });
    } catch {
      toast({
        title: "خطا در کپی",
        variant: "destructive",
      });
    }
  };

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
      <div
        role="dialog"
        aria-modal="true"
        aria-label="علاقه‌مندی‌ها"
        className={cn(
          "absolute bottom-0 right-0 top-0 flex w-full max-w-[440px] flex-col transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        style={{
          background: "rgba(8, 9, 20, 0.97)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 0 60px rgba(185, 92, 255, 0.2)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-purple/20 to-pink/20 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple to-pink neon-purple">
              <Heart className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                علاقه‌مندی‌ها
              </h3>
              <span className="text-xs text-foreground/60">
                {items.length === 0
                  ? "خالی است"
                  : `${new Intl.NumberFormat("fa-IR").format(items.length)} محصول`}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={shareWishlist}
                aria-label="اشتراک‌گذاری لیست"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
              >
                <Share2 className="h-4 w-4" />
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

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/5">
              <Heart className="h-10 w-10 text-foreground/30" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">
                لیست علاقه‌مندی‌های شما خالی است
              </p>
              <p className="mt-1 text-sm text-foreground/55">
                محصولات مورد علاقه خود را نشانه‌گذاری کنید
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="btn-pink-gradient mt-2 inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold"
            >
              کشف محصولات
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:border-white/15"
              >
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
                </div>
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
                    <button
                      onClick={() => removeItem(wishlistKey(item))}
                      aria-label="حذف"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-red-500/15 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span
                    className="mt-1 text-sm font-bold"
                    style={{ color: item.accent }}
                  >
                    {formatToman(item.price)}
                  </span>
                  <button
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        emoji: item.emoji,
                        accent: item.accent,
                        category: item.category,
                        variantLabel: item.variantLabel,
                      })
                    }
                    className="mt-auto flex h-8 items-center justify-center gap-1.5 rounded-full bg-white/5 text-xs font-medium text-white transition-all hover:bg-gradient-to-l hover:from-pink hover:to-purple hover:neon-pink"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    افزودن به سبد
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
