"use client";

import * as React from "react";
import { Users, Package, Star, Award } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "مشتری راضی",
    accent: "#ff4f87",
  },
  {
    icon: Package,
    value: 50000,
    suffix: "+",
    label: "سفارش موفق",
    accent: "#b95cff",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "",
    label: "میانگین امتیاز",
    accent: "#ffd85c",
    decimals: 1,
  },
  {
    icon: Award,
    value: 114,
    suffix: "",
    label: "سال تجربه",
    accent: "#00e5ff",
  },
];

function useCountUp(target: number, duration: number, decimals = 0) {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const started = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  const formatted = decimals > 0
    ? new Intl.NumberFormat("fa-IR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value)
    : new Intl.NumberFormat("fa-IR", {
        maximumFractionDigits: 0,
      }).format(Math.round(value));

  return { ref, formatted };
}

function StatItem({
  icon: Icon,
  value,
  suffix,
  label,
  accent,
  decimals = 0,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  value: number;
  suffix: string;
  label: string;
  accent: string;
  decimals?: number;
}) {
  const { ref, formatted } = useCountUp(value, 2000, decimals);
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20">
      {/* Glow */}
      <div
        className="pointer-events-none absolute -top-8 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
        style={{ background: accent }}
      />
      <div className="relative">
        <span
          className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{
            background: `${accent}1a`,
            border: `1px solid ${accent}44`,
          }}
        >
          <Icon className="h-6 w-6" style={{ color: accent }} />
        </span>
        <div className="flex items-baseline justify-center gap-0.5">
          <span
            ref={ref}
            className="text-3xl font-bold tabular-nums sm:text-4xl"
            style={{ color: accent }}
          >
            {formatted}
          </span>
          <span className="text-2xl font-bold" style={{ color: accent }}>
            {suffix}
          </span>
        </div>
        <p className="mt-1 text-xs text-foreground/60 sm:text-sm">{label}</p>
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-8 sm:py-12">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s, i) => (
          <StatItem key={i} {...s} />
        ))}
      </div>
    </section>
  );
}
