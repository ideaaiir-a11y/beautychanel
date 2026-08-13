"use client";

import * as React from "react";
import { Gift, Sparkles, ArrowLeft, ArrowRight, RotateCcw, Check } from "lucide-react";
import { products } from "@/data/products";
import { useUI } from "@/lib/ui-store";
import { useCart } from "@/lib/cart-store";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Question = {
  id: string;
  q: string;
  options: { label: string; emoji: string; match: string }[];
};

const QUESTIONS: Question[] = [
  {
    id: "recipient",
    q: "هدیه برای چه کسی است؟",
    options: [
      { label: "مادر", emoji: "👩", match: "skincare" },
      { label: "همدم", emoji: "💕", match: "perfume" },
      { label: "دوست", emoji: "👯", match: "lipstick" },
      { label: "خودم", emoji: "✨", match: "perfume" },
    ],
  },
  {
    id: "style",
    q: "سبک مورد علاقه؟",
    options: [
      { label: "کلاسیک و شیک", emoji: "🎩", match: "perfume" },
      { label: "جسور و خاص", emoji: "🔥", match: "lipstick" },
      { label: "طبیعی و ملایم", emoji: "🌿", match: "skincare" },
      { label: "خلاقانه و هنری", emoji: "🎨", match: "eye" },
    ],
  },
  {
    id: "budget",
    q: "بودجه شما؟",
    options: [
      { label: "زیر ۳ میلیون", emoji: "💰", match: "lipstick" },
      { label: "۳ تا ۵ میلیون", emoji: "💵", match: "face" },
      { label: "۵ تا ۱۰ میلیون", emoji: "💎", match: "perfume" },
      { label: "بدون محدودیت", emoji: "👑", match: "perfume" },
    ],
  },
];

export function GiftFinder() {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<string[]>([]);
  const [result, setResult] = React.useState<string | null>(null);
  const openQuickView = useUI((s) => s.openQuickView);
  const addItem = useCart((s) => s.addItem);

  const select = (match: string) => {
    const next = [...answers, match];
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Pick most frequent category
      const counts: Record<string, number> = {};
      next.forEach((m) => (counts[m] = (counts[m] || 0) + 1));
      const winner = Object.entries(counts).sort(
        (a, b) => b[1] - a[1]
      )[0][0];
      setResult(winner);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  const recommended = result
    ? products.filter((p) => p.categoryId === result).slice(0, 3)
    : [];

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      <div
        className="relative overflow-hidden rounded-[32px] border p-8 sm:p-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,79,135,0.12) 0%, rgba(185,92,255,0.10) 50%, rgba(0,201,255,0.06) 100%)",
          borderColor: "rgba(255,255,255,0.14)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        }}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-purple/20 blur-3xl" />
        <Sparkles className="pointer-events-none absolute left-10 top-8 h-5 w-5 animate-sparkle text-white/40" />

        {/* Header */}
        <div className="relative mb-6 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
            <Gift className="h-3.5 w-3.5" />
            راهنمای هدیه
          </span>
          <h2
            className="text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            هدیه ایده‌آل پیدا کن
          </h2>
          <p className="text-sm text-foreground/60">
            به ۳ سوال کوتاه پاسخ ده تا بهترین پیشنهاد را دریافت کنی
          </p>
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-2xl">
          {!result ? (
            <div>
              {/* Progress */}
              <div className="mb-6 flex items-center justify-center gap-2">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      i <= step
                        ? "w-10 bg-gradient-to-l from-pink to-purple"
                        : "w-6 bg-white/10"
                    )}
                  />
                ))}
              </div>

              {/* Question */}
              <div className="text-center">
                <p className="mb-1 text-xs text-foreground/50">
                  سوال {new Intl.NumberFormat("fa-IR").format(step + 1)} از{" "}
                  {new Intl.NumberFormat("fa-IR").format(QUESTIONS.length)}
                </p>
                <h3
                  className="mb-6 text-xl font-bold text-white sm:text-2xl"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  {QUESTIONS[step].q}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {QUESTIONS[step].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => select(opt.match)}
                      className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-pink/40 hover:bg-pink/5 hover:neon-pink"
                    >
                      <span className="text-4xl transition-transform duration-300 group-hover:scale-125">
                        {opt.emoji}
                      </span>
                      <span className="text-xs font-medium text-foreground/80 group-hover:text-white">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Back */}
                {step > 0 && (
                  <button
                    onClick={() => {
                      setStep(step - 1);
                      setAnswers(answers.slice(0, -1));
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-foreground/70 transition-all hover:bg-white/10"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    سوال قبلی
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results */
            <div>
              <div className="mb-6 flex flex-col items-center gap-2 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple neon-pink">
                  <Check className="h-8 w-8 text-white" />
                </span>
                <h3
                  className="text-xl font-bold text-white sm:text-2xl"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  پیشنهاد ویژه برای شما
                </h3>
                <p className="text-sm text-foreground/60">
                  بر اساس پاسخ‌های شما، این محصولات را پیشنهاد می‌دهیم
                </p>
              </div>

              {/* Recommendations */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {recommended.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20"
                  >
                    <div
                      className="relative mb-3 flex h-28 items-center justify-center overflow-hidden rounded-xl"
                      style={{ background: p.gradient }}
                    >
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-24 w-24 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <span className="text-5xl">{p.emoji}</span>
                      )}
                    </div>
                    <h4 className="line-clamp-1 text-sm font-bold text-white">
                      {p.name}
                    </h4>
                    <p className="text-[10px] text-foreground/50">{p.category}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span
                        className="text-sm font-bold"
                        style={{ color: p.accent }}
                      >
                        {formatToman(p.price)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          openQuickView(p);
                        }}
                        aria-label="مشاهده سریع"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all hover:scale-110 hover:neon-pink"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex justify-center gap-3">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-foreground/80 transition-all hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  شروع دوباره
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
