"use client";

import { Shield, Truck, Gift, Headphones } from "lucide-react";

const features = [
  { icon: Shield, label: "اصالت تضمینی" },
  { icon: Truck, label: "ارسال سریع" },
  { icon: Gift, label: "بسته‌بندی شیک" },
  { icon: Headphones, label: "پشتیبانی ۲۴/۷" },
];

export function HeroFeatures() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-20">
      {/* Subtle top divider */}
      <div className="mx-auto h-px w-[92%] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="grid grid-cols-2 gap-2 px-4 py-3 backdrop-blur-md sm:grid-cols-4 sm:gap-4 sm:px-8 sm:py-4">
        {features.map((f, i) => (
          <div
            key={i}
            className="group flex items-center justify-center gap-2 rounded-2xl px-2 py-2 transition-colors hover:bg-white/15 sm:gap-3 sm:px-4"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-[#1a1421] shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
              <f.icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <span
              className="text-xs font-semibold text-[#1a1421] sm:text-sm"
              style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}
            >
              {f.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
