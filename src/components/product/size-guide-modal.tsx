"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X, Ruler, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type SizeGuideProps = {
  open: boolean;
  onClose: () => void;
  type: "shades" | "sizes";
};

const SHADE_GUIDE = [
  { name: "قرمز کلاسیک", hex: "#c0203a", desc: "قرمز سنتی، مناسب همه پوست‌ها", tone: "گرم" },
  { name: "صورتی عاشقانه", hex: "#ff5c8a", desc: "صورتی روشن، برای استایل روزانه", tone: "سرد" },
  { name: "برهنه", hex: "#c97b6a", desc: "رنگ طبیعی لب، ظاهر ملایم", tone: "خنثی" },
  { name: "بوردو", hex: "#7a1f2e", desc: "قرمز تیره، مناسب شب و مجالس", tone: "گرم" },
  { name: "مرجانی", hex: "#ff6b4a", desc: "مرجانی شاد، برای فصل تابستان", tone: "گرم" },
];

const PERFUME_SIZES = [
  { size: "۲۰ ml", desc: "مناسب برای سفر و امتحان اول", lasting: "۳-۴ ساعت", best: "سبک" },
  { size: "۵۰ ml", desc: "حجم متوسط، مناسب استفاده روزمره", lasting: "۵-۶ ساعت", best: "متوسط" },
  { size: "۱۰۰ ml", desc: "حجم استاندارد، ارزش خرید بالا", lasting: "۷-۸ ساعت", best: "محبوب" },
  { size: "۲۰۰ ml", desc: "حجم بزرگ، برای استفاده طولانی‌مدت", lasting: "۸+ ساعت", best: "اقتصادی" },
];

export function SizeGuideModal({ open, onClose, type }: SizeGuideProps) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[85] flex items-center justify-center p-4 transition-all duration-300",
        open ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="راهنمای انتخاب"
        className={cn(
          "relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] transition-all duration-300",
          open ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-pink/15 to-purple/15 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <Ruler className="h-5 w-5 text-white" />
            </span>
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              {type === "shades" ? "راهنمای انتخاب رنگ" : "راهنمای انتخاب حجم"}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[65vh] overflow-y-auto p-5">
          {type === "shades" ? (
            <div className="space-y-2">
              {SHADE_GUIDE.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:border-white/15"
                >
                  <span
                    className="h-12 w-12 shrink-0 rounded-xl border border-white/20"
                    style={{ background: s.hex }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{s.name}</h4>
                      <span
                        className="rounded-full px-2 py-0.5 text-[9px] font-medium"
                        style={{
                          background:
                            s.tone === "گرم"
                              ? "rgba(255,79,135,0.15)"
                              : s.tone === "سرد"
                              ? "rgba(0,201,255,0.15)"
                              : "rgba(255,255,255,0.08)",
                          color:
                            s.tone === "گرم"
                              ? "#ff9fbd"
                              : s.tone === "سرد"
                              ? "#00cfff"
                              : "#a8a5b2",
                        }}
                      >
                        {s.tone}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-foreground/60">{s.desc}</p>
                  </div>
                </div>
              ))}
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-[11px] text-foreground/65">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" style={{ color: "#00e5ff" }} />
                <p>
                  برای پوست گرم (زرد/طلایی) رنگ‌های گرم و برای پوست سرد (صورتی/آبی)
                  رنگ‌های سرد مناسب‌تر هستند. در صورت تردید، رنگ برهنه انتخاب ایمنی است.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {PERFUME_SIZES.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:border-white/15"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink/20 to-purple/20 text-xs font-bold text-pink-light">
                    {s.size}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{s.size}</h4>
                      {s.best === "محبوب" && (
                        <span className="rounded-full bg-pink/20 px-2 py-0.5 text-[9px] font-bold text-pink-light">
                          پرفروش
                        </span>
                      )}
                      {s.best === "اقتصادی" && (
                        <span className="rounded-full bg-green-400/20 px-2 py-0.5 text-[9px] font-bold text-green-400">
                          اقتصادی
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-foreground/60">{s.desc}</p>
                    <p className="mt-0.5 text-[10px] text-foreground/45">
                      ماندگاری: {s.lasting}
                    </p>
                  </div>
                </div>
              ))}
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-[11px] text-foreground/65">
                <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#00e5ff" }} />
                <p>
                  حجم ۱۰۰ میلی‌لیتر معمولاً بهترین ارزش خرید را دارد. اگر اولین بار است
                  که یک عطر را امتحان می‌کنید، حجم ۲۰ یا ۵۰ میلی‌لیتر پیشنهاد می‌شود.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
