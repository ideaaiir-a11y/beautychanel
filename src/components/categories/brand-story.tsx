"use client";

import { Sparkles, Award, Leaf, Heart, ArrowLeft } from "lucide-react";
import { CCLogo } from "@/components/ui-custom/cc-logo";

const values = [
  {
    icon: Award,
    title: "اصالت تضمینی",
    desc: "تمامی محصولات مستقیم از منابع رسمی تأمین می‌شوند",
    accent: "#ff4f87",
  },
  {
    icon: Leaf,
    title: "مواد طبیعی",
    desc: "فرمولاسیون با عصاره‌های ارگانیک و بدون مواد مضر",
    accent: "#ffd85c",
  },
  {
    icon: Heart,
    title: "مراقبت ویژه",
    desc: "تیم متخصص پوست و آرایش همراه شما در هر انتخاب",
    accent: "#b95cff",
  },
];

export function BrandStory() {
  return (
    <section
      id="about"
      className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16"
    >
      <div
        className="relative overflow-hidden rounded-[32px] border p-8 sm:p-12 lg:p-16"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,79,135,0.10) 0%, rgba(185,92,255,0.08) 50%, rgba(0,201,255,0.06) 100%)",
          borderColor: "rgba(255,255,255,0.12)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-purple/20 blur-3xl" />
        <Sparkles className="pointer-events-none absolute right-10 top-10 h-5 w-5 animate-sparkle text-white/40" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Right: visual */}
          <div className="relative order-1 flex justify-center lg:order-2">
            <div className="relative">
              {/* Main circular frame */}
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.4)] sm:h-80 sm:w-80">
                <img
                  src="/images/hero/model.png"
                  alt="زیبایی لوکس شنل"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink/30 via-transparent to-transparent" />
              </div>
              {/* Floating CC badge */}
              <div className="absolute -bottom-2 -left-2 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-white/30 bg-black/60 backdrop-blur-md sm:h-24 sm:w-24">
                <CCLogo className="h-7 w-7 text-white sm:h-8 sm:w-8" />
                <span className="mt-0.5 text-[8px] font-bold tracking-widest text-pink-light sm:text-[9px]">
                  EST. 1910
                </span>
              </div>
              {/* Floating stat */}
              <div className="absolute -right-4 top-8 flex flex-col items-center rounded-2xl border border-white/15 bg-black/60 px-3 py-2 backdrop-blur-md sm:-right-6">
                <span className="text-2xl font-bold text-gold sm:text-3xl">
                  ۱۱۴
                </span>
                <span className="text-[9px] text-foreground/60 sm:text-[10px]">
                  سال تجربه
                </span>
              </div>
            </div>
          </div>

          {/* Left: content */}
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
              <Sparkles className="h-3.5 w-3.5" />
              داستان ما
            </span>
            <h2
              className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              زیبایی،
              <span className="text-gradient-pink"> یک میراث </span>
              است
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70 sm:text-base">
              CHANEL BEAUTY با بیش از یک قرن تجربه در دنیای لوکس آرایشی،
              محصولاتی بی‌نظیر را با بالاترین کیفیت و اصالت به شما عرضه می‌کند.
              رسالت ما، خلق زیبایی پایدار و امضای شخصی هر فرد است.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground/60">
              از عطرهای افسانه‌ای تا مراقبت ویژه پوست، هر محصول شنل روایتی از
              هنر، نوآوری و تعهد به کمال است.
            </p>

            {/* Values */}
            <div className="mt-6 space-y-3">
              {values.map((v, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: `${v.accent}1a`,
                      border: `1px solid ${v.accent}44`,
                    }}
                  >
                    <v.icon className="h-5 w-5" style={{ color: v.accent }} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{v.title}</p>
                    <p className="text-xs text-foreground/60">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white transition-all hover:border-pink/40 hover:bg-pink/10">
              بیشتر بدانید
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
