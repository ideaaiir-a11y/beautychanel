"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Phone,
} from "lucide-react";
import { useOrders, type Order } from "@/lib/account-store";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

type TrackStep = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
};

const TRACK_STEPS: TrackStep[] = [
  { id: "placed", label: "ثبت سفارش", icon: CheckCircle2, desc: "سفارش شما ثبت شد" },
  { id: "processing", label: "در حال پردازش", icon: Clock, desc: "آماده‌سازی سفارش" },
  { id: "shipped", label: "ارسال شده", icon: Truck, desc: "در حال ارسال" },
  { id: "delivered", label: "تحویل داده شد", icon: MapPin, desc: "به دست شما رسید" },
];

function getStepIndex(status: Order["status"]): number {
  switch (status) {
    case "processing":
      return 1;
    case "shipped":
      return 2;
    case "delivered":
      return 3;
    default:
      return 0;
  }
}

export function OrderTrackingModal() {
  const [open, setOpen] = React.useState(false);
  const [trackingId, setTrackingId] = React.useState("");
  const [searched, setSearched] = React.useState(false);
  const { orders } = useOrders();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  // Expose open via a custom event (simple pattern)
  React.useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-order-tracking", handler);
    return () => window.removeEventListener("open-order-tracking", handler);
  }, []);

  React.useEffect(() => {
    if (!open) return;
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
  }, [open]);

  if (!mounted) return null;

  const search = () => {
    setSearched(true);
  };

  const foundOrder = trackingId.trim()
    ? orders.find((o) => o.id.toLowerCase() === trackingId.trim().toLowerCase())
    : undefined;
  const stepIdx = foundOrder ? getStepIndex(foundOrder.status) : 0;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[85] flex items-start justify-center p-4 pt-[6vh] transition-all duration-300",
        open ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!open}
    >
      <div
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="پیگیری سفارش"
        className={cn(
          "relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] transition-all duration-300",
          open ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-pink/15 to-purple/15 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <Truck className="h-5 w-5 text-white" />
            </span>
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              پیگیری سفارش
            </h3>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          {/* Search */}
          <div className="mb-5 flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
              <input
                value={trackingId}
                onChange={(e) => {
                  setTrackingId(e.target.value);
                  setSearched(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && search()}
                placeholder="کد سفارش (مثال: CH-XXXXXX)"
                dir="ltr"
                className="h-11 w-full rounded-full border border-white/10 bg-white/5 pr-10 pl-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
              />
            </div>
            <button
              onClick={search}
              className="btn-pink-gradient flex h-11 items-center justify-center rounded-full px-5 text-sm font-bold"
            >
              پیگیری
            </button>
          </div>

          {/* Results */}
          {searched && !foundOrder && (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <Package className="h-8 w-8 text-red-400" />
              </div>
              <p className="text-sm font-bold text-white">سفارشی یافت نشد</p>
              <p className="text-xs text-foreground/55">
                کد سفارش را بررسی کنید یا از بخش سفارشات حساب کاربری استفاده کنید
              </p>
            </div>
          )}

          {foundOrder && (
            <div className="space-y-5">
              {/* Order info */}
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-foreground/50">کد سفارش</p>
                    <p
                      className="text-sm font-bold tracking-wider text-white"
                      dir="ltr"
                    >
                      {foundOrder.id}
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-foreground/50">تاریخ</p>
                    <p className="text-xs font-medium text-white">
                      {foundOrder.date}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-white/8 pt-3">
                  {foundOrder.items.slice(0, 4).map((it, i) => (
                    <div
                      key={i}
                      className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg"
                      style={{ background: it.accent + "18" }}
                    >
                      {it.image ? (
                        <img
                          src={it.image}
                          alt={it.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-sm">{it.emoji}</span>
                      )}
                    </div>
                  ))}
                  <span className="mr-auto text-xs font-bold text-pink-light">
                    {formatToman(foundOrder.total)}
                  </span>
                </div>
              </div>

              {/* Tracking timeline */}
              <div className="relative">
                {TRACK_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const done = i <= stepIdx;
                  const active = i === stepIdx;
                  return (
                    <div key={step.id} className="relative flex gap-3 pb-6 last:pb-0">
                      {/* Connector line */}
                      {i < TRACK_STEPS.length - 1 && (
                        <div
                          className={cn(
                            "absolute right-[18px] top-9 h-[calc(100%-2rem)] w-0.5",
                            i < stepIdx ? "bg-green-400" : "bg-white/10"
                          )}
                        />
                      )}
                      {/* Icon */}
                      <span
                        className={cn(
                          "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                          done
                            ? "border-green-400 bg-green-400/20 text-green-400"
                            : "border-white/15 bg-white/5 text-foreground/40",
                          active && "neon-pink border-pink bg-pink/20 text-pink-light"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      {/* Text */}
                      <div className="pt-1.5">
                        <p
                          className={cn(
                            "text-sm font-bold",
                            done ? "text-white" : "text-foreground/50"
                          )}
                        >
                          {step.label}
                        </p>
                        <p className="text-[11px] text-foreground/50">
                          {done ? step.desc : "در انتظار"}
                        </p>
                        {active && (
                          <p className="mt-1 text-[10px] font-medium text-pink-light">
                            ● مرحله فعلی
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Support */}
              <div className="flex items-center justify-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[11px] text-foreground/55">
                <Phone className="h-3.5 w-3.5 text-pink-light" />
                نیاز به کمک؟
                <a
                  href="tel:02112345678"
                  dir="ltr"
                  className="font-bold text-pink-light"
                >
                  ۰۲۱-۱۲۳۴۵۶۷۸
                </a>
              </div>
            </div>
          )}

          {!searched && orders.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <Package className="h-8 w-8 text-foreground/30" />
              </div>
              <p className="text-sm font-bold text-white">سفارشی ثبت نشده است</p>
              <p className="text-xs text-foreground/55">
                کد سفارش خود را برای پیگیری وارد کنید
              </p>
            </div>
          )}

          {!searched && orders.length > 0 && (
            <div className="space-y-2">
              <p className="mb-2 text-xs font-medium text-foreground/60">
                سفارشات اخیر شما:
              </p>
              {orders.slice(0, 3).map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    setTrackingId(o.id);
                    setSearched(true);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] p-3 text-right transition-all hover:border-pink/40 hover:bg-pink/5"
                >
                  <span
                    className="text-xs font-bold tracking-wider text-white"
                    dir="ltr"
                  >
                    {o.id}
                  </span>
                  <span className="text-[11px] text-foreground/55">{o.date}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
