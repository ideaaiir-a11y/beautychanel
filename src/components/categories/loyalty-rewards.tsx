"use client";

import { Gift, Star, Crown, Sparkles, ArrowLeft } from "lucide-react";
import { CCLogo } from "@/components/ui-custom/cc-logo";

const tiers = [
  {
    name: "نقره‌ای",
    icon: Star,
    accent: "#a8a5b2",
    min: "۵ میلیون",
    perks: ["۵٪ تخفیف روی همه خریدها", "ارسال رایگان", "پیشنهادهای ویژه"],
  },
  {
    name: "طلایی",
    icon: Crown,
    accent: "#ffd85c",
    min: "۱۵ میلیون",
    perks: [
      "۱۰٪ تخفیف روی همه خریدها",
      "ارسال رایگان اولویت‌دار",
      "دسترسی زودهنگام به محصولات جدید",
      "کادو تولد ویژه",
    ],
    featured: true,
  },
  {
    name: "پلاتینیوم",
    icon: Sparkles,
    accent: "#b95cff",
    min: "۳۰ میلیون",
    perks: [
      "۱۵٪ تخفیف روی همه خریدها",
      "مشاوره آرایشی اختصاصی رایگان",
      "دعوت به رویدادهای خصوصی",
      "هدیه لوکس سالانه",
    ],
  },
];

export function LoyaltyRewards() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      <div
        className="relative overflow-hidden rounded-[32px] border p-8 sm:p-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,216,92,0.10) 0%, rgba(255,79,135,0.08) 50%, rgba(185,92,255,0.06) 100%)",
          borderColor: "rgba(255,216,92,0.20)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-pink/20 blur-3xl" />
        <Sparkles className="pointer-events-none absolute right-10 top-8 h-5 w-5 animate-sparkle text-gold/60" />

        {/* Header */}
        <div className="relative mb-8 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
            <Gift className="h-3.5 w-3.5" />
            باشگاه مشتریان وفادار
          </span>
          <h2
            className="text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            با هر خرید، <span className="text-gradient-gold">پاداش بگیرید</span>
          </h2>
          <p className="max-w-xl text-sm text-foreground/65 sm:text-base">
            عضو باشگاه CHANEL BEAUTY شوید و با هر خرید امتیاز جمع کنید، تخفیف
            بگیرید و از مزایای ویژه لذت ببرید.
          </p>
        </div>

        {/* Tiers */}
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className="relative overflow-hidden rounded-2xl border bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
                style={{
                  borderColor: tier.featured
                    ? tier.accent
                    : "rgba(255,255,255,0.10)",
                  boxShadow: tier.featured
                    ? `0 0 30px ${tier.accent}55, 0 12px 40px rgba(0,0,0,0.3)`
                    : "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                {tier.featured && (
                  <span
                    className="absolute left-4 top-4 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#1a1421]"
                    style={{ background: tier.accent }}
                  >
                    محبوب‌ترین
                  </span>
                )}

                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl"
                    style={{
                      background: `${tier.accent}1a`,
                      border: `1px solid ${tier.accent}44`,
                    }}
                  >
                    <Icon
                      className="h-8 w-8"
                      style={{ color: tier.accent }}
                    />
                  </span>
                </div>

                <h3
                  className="text-center text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  {tier.name}
                </h3>
                <p className="mt-1 text-center text-xs text-foreground/55">
                  خرید سالانه از {tier.min} تومان
                </p>

                {/* Perks */}
                <ul className="mt-5 space-y-2.5">
                  {tier.perks.map((perk, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-foreground/75"
                    >
                      <span
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                        style={{ background: `${tier.accent}22` }}
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className="h-2.5 w-2.5"
                          fill="none"
                        >
                          <path
                            d="M2 6l3 3 5-6"
                            stroke={tier.accent}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>

                <button
                  className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-bold transition-all"
                  style={{
                    borderColor: tier.featured ? tier.accent : "rgba(255,255,255,0.15)",
                    color: tier.featured ? "#1a1421" : "white",
                    background: tier.featured ? tier.accent : "rgba(255,255,255,0.05)",
                  }}
                >
                  {tier.featured ? "شروع کنید" : "اطلاعات بیشتر"}
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom points display */}
        <div className="relative mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <CCLogo className="h-8 w-8 text-gold" color="#ffd85c" />
            <div>
              <p className="text-sm font-bold text-white">
                امتیاز فعلی شما:{" "}
                <span className="text-gold">۲٬۴۵۰ امتیاز</span>
              </p>
              <p className="text-xs text-foreground/55">
                تا رسیدن به سطح طلایی ۵۵۰ امتیاز دیگر نیاز دارید
              </p>
            </div>
          </div>
          <div className="w-full sm:w-48">
            <div className="mb-1 flex justify-between text-[10px] text-foreground/50">
              <span>نقره‌ای</span>
              <span>طلایی</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-l from-gold to-pink"
                style={{ width: "82%", boxShadow: "0 0 10px rgba(255,216,92,0.5)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
