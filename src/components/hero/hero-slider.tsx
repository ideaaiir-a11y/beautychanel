"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { heroSlides } from "@/data/heroSlides";
import { CCLogo } from "@/components/ui-custom/cc-logo";
import { cn } from "@/lib/utils";
import { HeroFeatures } from "./hero-features";

export function HeroSlider() {
  const [current, setCurrent] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const slidesRef = React.useRef<HTMLDivElement>(null);
  const total = heroSlides.length;

  const go = React.useCallback(
    (dir: 1 | -1) => {
      setCurrent((c) => (c + dir + total) % total);
    },
    [total]
  );

  const goTo = React.useCallback((i: number) => setCurrent(i), []);

  // Autoplay
  React.useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % total), 5500);
    return () => clearInterval(id);
  }, [isPaused, total]);

  // Keyboard
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(-1); // RTL: right arrow = previous
      if (e.key === "ArrowLeft") go(1); // RTL: left arrow = next
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Touch / swipe
  const touchStart = React.useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) {
      // RTL: swipe right-to-left (dx<0) = next
      go(dx < 0 ? 1 : -1);
    }
    touchStart.current = null;
  };

  return (
    <section
      id="home"
      className="relative mx-auto w-[92%] max-w-[1440px] py-4 sm:py-6"
      aria-roledescription="carousel"
      aria-label="اسلایدر اصلی"
    >
      <div
        ref={slidesRef}
        className="relative h-[520px] overflow-hidden rounded-[32px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:h-[560px] lg:h-[500px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {heroSlides.map((slide, i) => (
          <Slide key={slide.id} slide={slide} active={i === current} index={i} />
        ))}

        {/* Arrows */}
        <button
          onClick={() => go(-1)}
          aria-label="اسلاید قبلی"
          className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white/30 hover:neon-pink sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="اسلاید بعدی"
          className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white/30 hover:neon-pink sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-28 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-24">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`اسلاید ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-500",
                i === current
                  ? "w-8 bg-gradient-to-r from-pink to-purple neon-pink"
                  : "w-2 bg-white/40 hover:bg-white/70"
              )}
            />
          ))}
        </div>

        {/* Feature bar at the bottom of hero */}
        <HeroFeatures />
      </div>
    </section>
  );
}

function Slide({
  slide,
  active,
  index,
}: {
  slide: (typeof heroSlides)[number];
  active: boolean;
  index: number;
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 transition-opacity duration-700",
        active ? "z-20 opacity-100" : "z-10 pointer-events-none opacity-0"
      )}
      aria-hidden={!active}
      style={{ background: slide.accentGradient }}
    >
      {/* Decorative floral / sparkle accents on the pink background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-pink/40 to-transparent blur-3xl" />
        <div className="absolute -left-16 top-1/3 h-64 w-64 rounded-full bg-gradient-to-tr from-purple/30 to-transparent blur-3xl" />
        <Sparkles className="absolute right-1/3 top-10 h-5 w-5 animate-sparkle text-white/60" />
        <Sparkles
          className="absolute left-1/4 top-1/2 h-4 w-4 animate-sparkle text-white/50"
          style={{ animationDelay: "1s" }}
        />
        <Sparkles
          className="absolute right-1/4 bottom-1/3 h-3 w-3 animate-sparkle text-white/40"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 grid h-full grid-cols-1 items-center gap-4 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:px-14">
        {/* LEFT: content (in RTL this is visually on the right side of grid) */}
        <div
          className={cn(
            "flex flex-col items-start gap-4 transition-all duration-700",
            active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          )}
          style={{ transitionDelay: active ? "200ms" : "0ms" }}
        >
          {/* Brand */}
          <div className="flex items-center gap-3">
            <CCLogo className="h-9 w-9 text-[#1a1421]" color="#1a1421" />
            <div className="flex flex-col leading-none">
              <span
                className="text-xl font-bold tracking-[0.3em] text-[#1a1421]"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                CHANEL
              </span>
              <span className="text-[10px] font-light tracking-[0.5em] text-[#1a1421]/70">
                BEAUTY
              </span>
            </div>
          </div>

          {/* Title */}
          <h2
            className="text-balance text-4xl font-bold leading-tight text-[#1a1421] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            {slide.title}{" "}
            <span className="bg-gradient-to-l from-[#ff4f87] to-[#b95cff] bg-clip-text text-transparent">
              {slide.highlight}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="max-w-md text-sm text-[#1a1421]/70 sm:text-base">
            {slide.subtitle}
          </p>

          {/* CTA */}
          <button className="group mt-2 inline-flex h-12 items-center gap-2 rounded-full border border-white/60 bg-gradient-to-l from-[#ff4f87] via-[#ff5c9a] to-[#b95cff] px-7 text-sm font-bold text-white shadow-[0_10px_30px_rgba(255,79,135,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_40px_rgba(255,79,135,0.65),0_0_30px_rgba(255,79,135,0.4)] sm:h-14 sm:px-9 sm:text-base">
            {slide.cta}
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </button>

          {/* Slide indicator pills */}
          <div className="mt-3 flex items-center gap-2 text-xs text-[#1a1421]/60">
            <span className="font-bold text-[#1a1421]">
              ۰{index + 1}
            </span>
            <span className="h-px w-8 bg-[#1a1421]/30" />
            <span>۰{heroSlides.length}</span>
          </div>
        </div>

        {/* RIGHT: visual composition (model + products) */}
        <div
          className={cn(
            "relative hidden h-full items-center justify-center transition-all duration-700 lg:flex",
            active ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
          )}
          style={{ transitionDelay: active ? "350ms" : "0ms" }}
        >
          <HeroComposition slide={slide} />
        </div>
      </div>
    </div>
  );
}

/**
 * Beauty model + product composition. Uses a stylized illustrated avatar
 * built with CSS/SVG so we don't depend on external images, plus floating
 * product cards (perfume, lipstick, foundation, cream, brush).
 */
function HeroComposition({ slide }: { slide: (typeof heroSlides)[number] }) {
  return (
    <div className="relative h-[440px] w-full max-w-[520px]">
      {/* Soft glow behind model */}
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-white/50 via-pink/20 to-transparent blur-2xl" />

      {/* Decorative arch behind model */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[160px] rounded-b-[160px] shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
        <img
          src="/images/hero/model.png"
          alt="مدل زیبایی شنل با آرایش حرفه‌ای"
          className="h-full w-full object-cover"
          loading="eager"
        />
        {/* Soft pink overlay to blend with hero bg */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pink-200/20 via-transparent to-pink-100/10" />
      </div>

      {/* Circular beauty badge */}
      <div className="absolute right-0 top-6 z-30 flex h-28 w-28 animate-float-y flex-col items-center justify-center rounded-full border-2 border-white/70 bg-white/30 text-center backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.2)] sm:h-32 sm:w-32">
        <CCLogo className="h-5 w-5 text-[#1a1421]" color="#1a1421" />
        <p
          className="mt-1 px-2 text-[10px] font-bold leading-tight text-[#1a1421] sm:text-xs"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          {slide.badge}
        </p>
        <p className="px-2 text-[9px] font-medium leading-tight text-[#1a1421]/70 sm:text-[10px]">
          {slide.badgeText}
        </p>
      </div>

      {/* Floating product chips */}
      <ProductChip
        label="Perfume"
        image="/images/products/31RGYgsF0oL._SY300_SX300_QL70_FMwebp_.webp"
        className="left-0 top-10 sm:left-2"
        delay="0s"
      />
      <ProductChip
        label="Lipstick"
        image="/images/products/612rSz+NulL._AC_SY300_SX300_QL70_ML2_.jpg"
        className="left-2 bottom-24 sm:left-0"
        delay="0.6s"
      />
      <ProductChip
        label="Foundation"
        image="/images/products/0017251_-150-.jpeg"
        className="right-6 bottom-10 sm:right-10"
        delay="1.2s"
      />
      <ProductChip
        label="Cream"
        image="/images/products/41SGorlf4yL._SY300_SX300_QL70_FMwebp_.webp"
        className="left-1/2 top-2 -translate-x-1/2"
        delay="1.8s"
      />
      <ProductChip
        label="Brush"
        image="/images/products/1762625.webp"
        className="bottom-0 right-1/3"
        delay="2.4s"
      />
    </div>
  );
}

function ProductChip({
  label,
  emoji,
  image,
  className,
  delay,
}: {
  label: string;
  emoji?: string;
  image?: string;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={cn(
        "absolute z-20 flex animate-float-y items-center gap-2 rounded-full border border-white/50 bg-white/40 px-3 py-1.5 text-xs font-medium text-[#1a1421] shadow-[0_6px_20px_rgba(0,0,0,0.15)] backdrop-blur-md",
        className
      )}
      style={{ animationDelay: delay }}
    >
      {image ? (
        <img
          src={image}
          alt={label}
          className="h-6 w-6 rounded-full object-cover"
        />
      ) : (
        <span className="text-base">{emoji}</span>
      )}
      <span className="tracking-wide">{label}</span>
    </div>
  );
}

/**
 * Stylized beauty model avatar (illustrated) using SVG + CSS.
 * A graceful woman with dark hair, pearl earrings, hand near face.
 */
function ModelAvatar() {
  return (
    <svg
      viewBox="0 0 300 400"
      className="h-full w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1f2e" />
          <stop offset="100%" stopColor="#1a1421" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde2d5" />
          <stop offset="100%" stopColor="#f5c9b0" />
        </linearGradient>
        <linearGradient id="lipsGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c12e63" />
          <stop offset="100%" stopColor="#ff4f87" />
        </linearGradient>
        <radialGradient id="cheekGrad" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ff9fbd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ff9fbd" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hair back */}
      <path
        d="M 60 180 Q 50 100 120 70 Q 180 50 220 80 Q 260 110 250 200 Q 255 280 240 340 L 210 360 Q 230 280 220 220 Q 215 180 200 160 Q 150 140 100 165 Q 75 185 70 230 Q 65 290 90 360 L 55 350 Q 45 270 60 180 Z"
        fill="url(#hairGrad)"
      />

      {/* Neck */}
      <rect x="130" y="240" width="40" height="50" rx="14" fill="url(#skinGrad)" />

      {/* Shoulders / body */}
      <path
        d="M 70 400 Q 80 310 110 290 Q 140 275 150 290 Q 160 275 190 290 Q 220 310 230 400 Z"
        fill="#1a1421"
        opacity="0.92"
      />
      {/* Dress shimmer */}
      <path
        d="M 110 295 Q 150 285 190 295 L 180 320 Q 150 310 120 320 Z"
        fill="#ff4f87"
        opacity="0.25"
      />

      {/* Face */}
      <ellipse cx="150" cy="180" rx="52" ry="62" fill="url(#skinGrad)" />

      {/* Hair front (bangs) */}
      <path
        d="M 100 150 Q 110 110 150 105 Q 195 110 200 155 Q 180 135 150 138 Q 120 135 100 150 Z"
        fill="url(#hairGrad)"
      />
      <path
        d="M 95 160 Q 92 200 105 230 Q 100 200 102 170 Z"
        fill="url(#hairGrad)"
      />
      <path
        d="M 205 160 Q 208 200 195 230 Q 200 200 198 170 Z"
        fill="url(#hairGrad)"
      />

      {/* Cheeks blush */}
      <ellipse cx="120" cy="195" rx="14" ry="10" fill="url(#cheekGrad)" />
      <ellipse cx="180" cy="195" rx="14" ry="10" fill="url(#cheekGrad)" />

      {/* Eyebrows */}
      <path
        d="M 118 162 Q 130 156 142 162"
        stroke="#3a2a35"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 158 162 Q 170 156 182 162"
        stroke="#3a2a35"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Eyes (closed, elegant) */}
      <path
        d="M 118 178 Q 130 184 142 178"
        stroke="#1a1421"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 158 178 Q 170 184 182 178"
        stroke="#1a1421"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Eyelashes */}
      <path d="M 120 179 L 118 175" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 125 181 L 124 176" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 137 181 L 138 176" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 142 179 L 144 175" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 158 179 L 156 175" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 163 181 L 162 176" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 175 181 L 176 176" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 180 179 L 182 175" stroke="#1a1421" strokeWidth="1.2" strokeLinecap="round" />

      {/* Nose */}
      <path
        d="M 150 188 Q 148 205 145 212 Q 150 215 155 212 Q 152 205 150 188"
        fill="#e8b89a"
        opacity="0.6"
      />

      {/* Lips */}
      <path
        d="M 135 222 Q 142 218 150 220 Q 158 218 165 222 Q 158 230 150 231 Q 142 230 135 222 Z"
        fill="url(#lipsGrad)"
      />
      <path
        d="M 138 222 Q 150 220 162 222"
        stroke="#a02050"
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />

      {/* Pearl earrings */}
      <circle cx="100" cy="200" r="5" fill="#fff" opacity="0.9" />
      <circle cx="100" cy="200" r="5" fill="none" stroke="#ffd85c" strokeWidth="0.5" opacity="0.6" />
      <circle cx="200" cy="200" r="5" fill="#fff" opacity="0.9" />
      <circle cx="200" cy="200" r="5" fill="none" stroke="#ffd85c" strokeWidth="0.5" opacity="0.6" />

      {/* Hand near face (elegant gesture) */}
      <g opacity="0.95">
        <path
          d="M 195 230 Q 215 235 220 255 Q 222 270 210 275 Q 200 270 195 255 Z"
          fill="url(#skinGrad)"
        />
        <path
          d="M 205 240 Q 210 245 212 252"
          stroke="#e8b89a"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
      </g>

      {/* Subtle highlight on cheekbone */}
      <ellipse cx="135" cy="175" rx="8" ry="4" fill="#fff" opacity="0.25" />
      <ellipse cx="165" cy="175" rx="8" ry="4" fill="#fff" opacity="0.25" />
    </svg>
  );
}
