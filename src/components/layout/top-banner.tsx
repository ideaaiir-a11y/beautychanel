"use client";

import * as React from "react";
import { Sparkles, X, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

function useCountdown(targetMs: number) {
  // Start as null so SSR and first client render match; the real time is
  // only read after mount, avoiding a server/client hydration mismatch.
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, targetMs - (now ?? targetMs));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  const fa = (n: number) =>
    new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(n);
  return { hours: fa(hours), minutes: fa(minutes), seconds: fa(seconds) };
}

export function TopBanner() {
  const [closed, setClosed] = React.useState(false);
  const [target] = React.useState(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  });
  const { hours, minutes, seconds } = useCountdown(target);

  if (closed) return null;

  return (
    <div
      className="relative z-40 overflow-hidden border-b border-white/10"
      style={{
        background:
          "linear-gradient(90deg, #ff4f87 0%, #b95cff 50%, #00cfff 100%)",
      }}
    >
      {/* Shimmer overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            backgroundSize: "200% 100%",
            animation: "shimmer 3s linear infinite",
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-4 py-2 text-center">
        <Flame className="hidden h-4 w-4 shrink-0 animate-pulse text-white sm:block" />
        <Sparkles className="hidden h-4 w-4 shrink-0 text-white sm:block" />
        <p className="text-xs font-bold text-white sm:text-sm">
          <span className="hidden sm:inline">جشنواره پاییز شنل — </span>
          تا ۴۰٪ تخفیف روی محصولات منتخب
          <span className="mx-2 hidden md:inline">|</span>
          <span className="hidden md:inline">پایان جشنواره:</span>
        </p>

        {/* Countdown */}
        <div className="flex items-center gap-1 font-mono text-xs font-bold text-white sm:text-sm">
          <span className="rounded bg-black/30 px-1.5 py-0.5 tabular-nums">
            {hours}
          </span>
          <span className="text-white/80">:</span>
          <span className="rounded bg-black/30 px-1.5 py-0.5 tabular-nums">
            {minutes}
          </span>
          <span className="text-white/80">:</span>
          <span className="rounded bg-black/30 px-1.5 py-0.5 tabular-nums">
            {seconds}
          </span>
        </div>

        <button
          onClick={() => setClosed(true)}
          aria-label="بستن"
          className="absolute left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition-all hover:bg-white/30"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </div>
  );
}
