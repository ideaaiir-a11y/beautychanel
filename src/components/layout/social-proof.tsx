"use client";

import * as React from "react";
import { ShoppingBag, X } from "lucide-react";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const NAMES = [
  "نگار م.",
  "سارا ا.",
  "مریم ر.",
  "زهرا ک.",
  "آرمان د.",
  "پارسا ف.",
  "نیلوفر س.",
  "آیدا ت.",
  "شیما ب.",
  "روژین ز.",
];

const CITIES = [
  "تهران",
  "اصفهان",
  "شیراز",
  "مشهد",
  "تبریز",
  "رشت",
  "اهواز",
  "کرج",
];

type Notif = {
  id: number;
  name: string;
  city: string;
  productName: string;
  productEmoji: string;
  productImage?: string;
  accent: string;
  time: string;
};

function randomNotif(): Notif {
  const p = products[Math.floor(Math.random() * products.length)];
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const city = CITIES[Math.floor(Math.random() * CITIES.length)];
  const mins = Math.floor(Math.random() * 30) + 1;
  return {
    id: Date.now() + Math.random(),
    name,
    city,
    productName: p.name,
    productEmoji: p.emoji,
    productImage: p.image,
    accent: p.accent,
    time: `${new Intl.NumberFormat("fa-IR").format(mins)} دقیقه پیش`,
  };
}

export function SocialProof() {
  const [current, setCurrent] = React.useState<Notif | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const showNotif = () => {
      setCurrent(randomNotif());
      setVisible(true);

      // Hide after 5 seconds
      timeoutId = setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    // First notification after 8 seconds
    const initial = setTimeout(showNotif, 8000);

    // Then every 15 seconds
    const interval = setInterval(() => {
      if (!document.hidden) showNotif();
    }, 15000);

    return () => {
      clearTimeout(initial);
      clearTimeout(timeoutId);
      clearInterval(interval);
    };
  }, []);

  if (!current) return null;

  return (
    <div
      className={cn(
        "fixed bottom-24 right-4 z-30 w-[300px] transition-all duration-500 lg:bottom-6 lg:right-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-white/12 p-3 backdrop-blur-xl"
        style={{
          background: "rgba(13, 14, 27, 0.92)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.5), 0 0 20px rgba(255, 79, 135, 0.2)",
        }}
      >
        <button
          onClick={() => setVisible(false)}
          aria-label="بستن"
          className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-foreground/50 transition-all hover:bg-white/10 hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>

        <div className="flex items-center gap-3">
          {/* Product thumbnail */}
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl"
            style={{ background: current.accent + "22" }}
          >
            {current.productImage ? (
              <img
                src={current.productImage}
                alt={current.productName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-2xl">{current.productEmoji}</span>
            )}
          </div>

          {/* Text */}
          <div className="flex-1 pr-1">
            <p className="text-xs leading-tight text-foreground/90">
              <span className="font-bold text-white">{current.name}</span> از{" "}
              <span className="font-bold text-pink-light">{current.city}</span>
            </p>
            <p className="mt-0.5 line-clamp-1 text-[11px] text-foreground/60">
              {current.productName} را خرید کرد
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-foreground/40">
              <ShoppingBag className="h-2.5 w-2.5" />
              {current.time}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-0.5 w-full bg-pink/30">
          <div
            className="h-full bg-gradient-to-l from-pink to-purple"
            style={{
              animation: visible
                ? "shrinkBar 5s linear forwards"
                : "none",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shrinkBar {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  );
}
