"use client";

import * as React from "react";
import { Bell, BellRing, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "chanel-price-alerts";

type Alert = {
  productId: string;
  email: string;
  targetPrice: number;
  date: string;
};

export function PriceAlertButton({
  productId,
  productName,
  currentPrice,
  accent,
}: {
  productId: string;
  productName: string;
  currentPrice: number;
  accent: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [targetPrice, setTargetPrice] = React.useState(
    Math.round(currentPrice * 0.9)
  );
  const [subscribed, setSubscribed] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const alerts: Alert[] = JSON.parse(raw);
        if (alerts.find((a) => a.productId === productId)) {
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
        variant: "destructive",
      });
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const alerts: Alert[] = raw ? JSON.parse(raw) : [];
      if (!alerts.find((a) => a.productId === productId)) {
        alerts.push({
          productId,
          email: email.trim(),
          targetPrice,
          date: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
      }
    } catch {
      /* ignore */
    }
    setSubscribed(true);
    setOpen(false);
    toast({
      title: "هشدار قیمت فعال شد! 🔔",
      description: `هر زمان قیمت ${productName} به ${new Intl.NumberFormat(
        "fa-IR"
      ).format(targetPrice)} تومان رسید، به شما اطلاع می‌دهیم.`,
    });
  };

  if (subscribed) {
    return (
      <div className="flex items-center gap-1.5 rounded-full border border-green-400/30 bg-green-400/10 px-2.5 py-1 text-[10px] font-medium text-green-400">
        <BellRing className="h-3 w-3" />
        هشدار قیمت فعال
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-foreground/70 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
      >
        <Bell className="h-3 w-3" />
        هشدار قیمت
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[86] flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-[24px] p-5"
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
              <span
                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl neon-pink"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent}88)` }}
              >
                <BellRing className="h-7 w-7 text-white" />
              </span>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                هشدار کاهش قیمت
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-foreground/65">
                وقتی قیمت{" "}
                <span className="font-bold text-pink-light">{productName}</span>{" "}
                به عدد دلخواه شما رسید، اطلاع دهید.
              </p>
            </div>

            <form onSubmit={subscribe} className="mt-4 space-y-3">
              {/* Target price */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/60">
                  قیمت هدف (تومان)
                </label>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  dir="ltr"
                  className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-center text-sm text-foreground focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
                />
                <div className="mt-1.5 flex gap-1.5">
                  {[0.9, 0.8, 0.7].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() =>
                        setTargetPrice(Math.round(currentPrice * r))
                      }
                      className="flex-1 rounded-full border border-white/10 bg-white/5 py-1 text-[10px] text-foreground/65 transition-all hover:bg-white/10"
                    >
                      {new Intl.NumberFormat("fa-IR", {
                        style: "percent",
                      }).format(1 - r)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل شما"
                dir="ltr"
                className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-center text-sm text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
              />

              <button
                type="submit"
                className="btn-pink-gradient flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
              >
                <Bell className="h-4 w-4" />
                ثبت هشدار قیمت
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
