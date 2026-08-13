"use client";

import * as React from "react";
import { Bell, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "chanel-backinstock";

type Subscription = {
  productId: string;
  email: string;
  date: string;
};

export function BackInStockButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const subs: Subscription[] = JSON.parse(raw);
        if (subs.find((s) => s.productId === productId)) {
          setSubscribed(true);
        }
      }
    } catch {
      /* ignore */
    }
  }, [productId]);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "ایمیل نامعتبر",
        description: "لطفاً یک ایمیل معتبر وارد کنید.",
        variant: "destructive",
      });
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const subs: Subscription[] = raw ? JSON.parse(raw) : [];
      if (!subs.find((s) => s.productId === productId)) {
        subs.push({
          productId,
          email: email.trim(),
          date: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
      }
    } catch {
      /* ignore */
    }
    setSubscribed(true);
    setOpen(false);
    setEmail("");
    toast({
      title: "ثبت‌نام شد! 🔔",
      description: `${productName} موجود شد به شما اطلاع می‌دهیم.`,
    });
  };

  if (subscribed) {
    return (
      <div className="flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-2 text-xs font-medium text-green-400">
        <Check className="h-3.5 w-3.5" />
        اطلاع‌رسانی فعال شد
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-2 text-xs font-medium text-pink-light transition-all hover:bg-pink/20"
      >
        <Bell className="h-3.5 w-3.5" />
        اطلاع از موجود شدن
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-[24px] p-6"
            style={{
              background: "rgba(13, 14, 27, 0.97)",
              backdropFilter: "blur(28px) saturate(160%)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="بستن"
              className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center">
              <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
                <Bell className="h-7 w-7 text-white" />
              </span>
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                اطلاع از موجود شدن
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground/65">
                به محض موجود شدن{" "}
                <span className="font-bold text-pink-light">{productName}</span>{" "}
                در فروشگاه، ایمیل اطلاع‌رسانی برای شما ارسال می‌شود.
              </p>
            </div>

            <form onSubmit={subscribe} className="mt-5 space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل خود را وارد کنید"
                dir="ltr"
                autoFocus
                className="h-11 w-full rounded-full border border-white/10 bg-white/5 px-4 text-center text-sm text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
              />
              <button
                type="submit"
                className="btn-pink-gradient flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
              >
                <Bell className="h-4 w-4" />
                ثبت‌نام اطلاع‌رسانی
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
