"use client";

import { Star, Quote } from "lucide-react";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  accent: string;
  initial: string;
};

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "نگار محمدی",
    role: "مشتری وفادار",
    text: "کیفیت محصولات فوق‌العاده است. عطر Coco Mademoiselle که خریدم، کاملاً اورجینال بود و ماندگاری عالی داشت. بسته‌بندی هم خیلی شیک بود.",
    rating: 5,
    accent: "#ff4f87",
    initial: "ن",
  },
  {
    id: "t2",
    name: "سارا احمدی",
    role: "آرایشگر حرفه‌ای",
    text: "به عنوان یک آرایشگر، همیشه محصولات اورجینال می‌خرم. CHANEL BEAUTY بهترین کیفیت رو با قیمت منصفانه ارائه می‌ده. ارسال هم سریع بود.",
    rating: 5,
    accent: "#b95cff",
    initial: "س",
  },
  {
    id: "t3",
    name: "مریم رضایی",
    role: "بلاگر زیبایی",
    text: "کرم Le Lift واقعاً معجزه می‌کنه! بعد از یک ماه استفاده، پوستم خیلی جوان‌تر و درخشان‌تر شده. حتماً پیشنهاد می‌کنم.",
    rating: 5,
    accent: "#ffd85c",
    initial: "م",
  },
];

export function Testimonials() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <span className="inline-block rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
          نظر مشتریان
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          تجربه خریداران ما
        </h2>
        <p className="text-sm text-foreground/60">
          بیش از ۱۰٬۰۰۰ مشتری راضی به ما اعتماد کرده‌اند
        </p>
      </div>

      {/* Stats row */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        {[
          { num: "۱۰٬۰۰۰+", label: "مشتری راضی", accent: "#ff4f87" },
          { num: "۴.۹", label: "میانگین امتیاز", accent: "#ffd85c" },
          { num: "۵۰٬۰۰۰+", label: "سفارش موفق", accent: "#b95cff" },
        ].map((s, i) => (
          <div
            key={i}
            className="glass flex flex-col items-center gap-1 rounded-2xl py-4"
          >
            <span
              className="text-2xl font-bold sm:text-3xl"
              style={{ color: s.accent }}
            >
              {s.num}
            </span>
            <span className="text-[11px] text-foreground/60 sm:text-xs">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Testimonial cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <article
            key={t.id}
            className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
            style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${t.accent}33`;
              e.currentTarget.style.borderColor = `${t.accent}66`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            {/* Quote icon */}
            <Quote
              className="absolute left-4 top-4 h-8 w-8 opacity-20"
              style={{ color: t.accent }}
            />

            {/* Rating */}
            <div className="mb-3 flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={
                    s <= t.rating
                      ? "h-4 w-4 fill-[#ffd85c] text-[#ffd85c]"
                      : "h-4 w-4 text-foreground/30"
                  }
                />
              ))}
            </div>

            {/* Text */}
            <p className="relative mb-5 text-sm leading-relaxed text-foreground/80">
              «{t.text}»
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 border-t border-white/8 pt-4">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, ${t.accent}, ${t.accent}88)`,
                  boxShadow: `0 0 16px ${t.accent}66`,
                }}
              >
                {t.initial}
              </span>
              <div>
                <p className="text-sm font-bold text-white">{t.name}</p>
                <p className="text-[11px] text-foreground/55">{t.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
