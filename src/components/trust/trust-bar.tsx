"use client";

import { CreditCard, RotateCcw, Truck } from "lucide-react";

const items = [
  {
    icon: CreditCard,
    title: "پرداخت امن",
    subtitle: "با درگاه‌های معتبر",
    accent: "#ffd85c" as const,
    accentClass: "neon-gold" as const,
  },
  {
    icon: RotateCcw,
    title: "ضمانت بازگشت کالا",
    subtitle: "تا ۷ روز بدون قید و شرط",
    accent: "#00e5ff" as const,
    accentClass: "neon-cyan" as const,
  },
  {
    icon: Truck,
    title: "ارسال به تمام نقاط کشور",
    subtitle: "با پست پیشتاز",
    accent: "#ff4f87" as const,
    accentClass: "neon-pink" as const,
  },
];

export function TrustBar() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-8 sm:py-12">
      <div className="glass-strong grid grid-cols-1 gap-4 rounded-[28px] p-6 sm:grid-cols-3 sm:gap-2 sm:p-8">
        {items.map((item, i) => (
          <div
            key={i}
            className="group flex items-center justify-center gap-4 px-4 py-3 sm:px-6"
          >
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 ${item.accentClass} transition-transform duration-300 group-hover:scale-110`}
            >
              <item.icon className="h-6 w-6" style={{ color: item.accent }} />
            </span>
            <div className="flex flex-col">
              <h3
                className="text-base font-bold text-white sm:text-lg"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="text-xs text-foreground/60 sm:text-sm">
                {item.subtitle}
              </p>
            </div>
            {/* Vertical divider between items on desktop */}
            {i < items.length - 1 && (
              <span className="hidden h-12 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent sm:block sm:mr-auto" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
