"use client";

import { Sparkles, ArrowLeft } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-8">
      <div
        className="relative overflow-hidden rounded-[28px] p-8 sm:p-12"
        style={{
          background:
            "linear-gradient(120deg, rgba(255,79,135,0.18) 0%, rgba(185,92,255,0.18) 50%, rgba(0,201,255,0.12) 100%)",
          border: "1px solid rgba(255,255,255,0.14)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-pink/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-purple/30 blur-3xl" />
        <Sparkles className="pointer-events-none absolute left-10 top-8 h-5 w-5 animate-sparkle text-white/60" />
        <Sparkles
          className="pointer-events-none absolute bottom-10 right-1/4 h-4 w-4 animate-sparkle text-white/50"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-right">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
              <Sparkles className="h-3.5 w-3.5" />
              کلکسیون محدود پاییز
            </span>
            <h2
              className="mt-3 text-2xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              تا <span className="text-gradient-pink">۴۰٪ تخفیف</span>
              <br className="hidden sm:block" />
              روی محصولات منتخب
            </h2>
            <p className="mt-3 text-sm text-foreground/70 sm:text-base">
              فرصت محدود برای تجربه زیبایی لوکس شنل با قیمت استثنایی
            </p>
          </div>

          <button className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/40 bg-gradient-to-l from-pink via-pink-neon to-purple px-7 text-sm font-bold text-white shadow-[0_10px_30px_rgba(255,79,135,0.5)] transition-all hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_14px_40px_rgba(255,79,135,0.65),0_0_30px_rgba(255,79,135,0.4)] sm:h-14 sm:px-9 sm:text-base">
            خرید کنید
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
