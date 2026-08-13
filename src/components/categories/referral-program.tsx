"use client";

import * as React from "react";
import { Gift, Users, Copy, Check, Share2, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAccount } from "@/lib/account-store";
import { cn } from "@/lib/utils";

export function ReferralProgram() {
  const { profile } = useAccount();
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  // Generate a referral code from the profile
  const referralCode = React.useMemo(() => {
    const name = (profile.name || "GUEST").replace(/\s/g, "").substring(0, 4).toUpperCase();
    const num = profile.points.toString(36).toUpperCase().substring(0, 4);
    return `CH-${name}${num}`;
  }, [profile]);

  const referralLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/?ref=${referralCode}`
      : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast({
        title: "لینک دعوت کپی شد! 🎁",
        description: "آن را با دوستان خود به اشتراک بگذارید.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "خطا در کپی", variant: "destructive" });
    }
  };

  const perks = [
    {
      icon: Gift,
      title: "۵۰۰ امتیاز",
      desc: "برای هر دوستی که اولین خریدش را انجام دهد",
      accent: "#ff4f87",
    },
    {
      icon: Award,
      title: "۲۰٪ تخفیف",
      desc: "کد تخفیف ویژه برای دوست دعوت شده",
      accent: "#ffd85c",
    },
    {
      icon: Users,
      title: "بدون محدودیت",
      desc: "هرچه بیشتر دعوت کنید، بیشتر پاداش بگیرید",
      accent: "#b95cff",
    },
  ];

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      <div
        className="relative overflow-hidden rounded-[32px] border p-8 sm:p-12"
        style={{
          background:
            "linear-gradient(135deg, rgba(185,92,255,0.12) 0%, rgba(255,79,135,0.10) 50%, rgba(0,201,255,0.06) 100%)",
          borderColor: "rgba(255,255,255,0.14)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        }}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-pink/20 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          {/* Right: content */}
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple">
              <Users className="h-3.5 w-3.5" />
              برنامه دعوت دوستان
            </span>
            <h2
              className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              دوستانتان را دعوت کنید،
              <br />
              <span className="text-gradient-pink">با هم پاداش بگیرید</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70 sm:text-base">
              لینک اختصاصی خود را با دوستان به اشتراک بگذارید. برای هر دوستی که
              اولین خریدش را انجام دهد، ۵۰۰ امتیاز هدیه بگیرید و دوستتان نیز ۲۰٪
              تخفیف روی اولین خرید دریافت می‌کند.
            </p>

            {/* Perks */}
            <div className="mt-6 space-y-3">
              {perks.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: `${p.accent}1a`,
                        border: `1px solid ${p.accent}44`,
                      }}
                    >
                      <Icon className="h-4 w-4" style={{ color: p.accent }} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{p.title}</p>
                      <p className="text-xs text-foreground/60">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left: referral card */}
          <div className="order-1 lg:order-2">
            <div className="mx-auto max-w-sm rounded-[24px] border border-white/12 bg-black/30 p-6 backdrop-blur-xl">
              <div className="text-center">
                <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
                  <Gift className="h-7 w-7 text-white" />
                </span>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  کد دعوت شما
                </h3>
              </div>

              {/* Code */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-xs text-foreground/50">کد اختصاصی</p>
                <p
                  className="mt-1 text-2xl font-bold tracking-wider text-pink-light"
                  dir="ltr"
                >
                  {referralCode}
                </p>
              </div>

              {/* Link + copy */}
              <div className="mt-3">
                <label className="mb-1.5 block text-xs font-medium text-foreground/60">
                  لینک دعوت
                </label>
                <div className="flex gap-2">
                  <input
                    value={referralLink}
                    readOnly
                    dir="ltr"
                    className="h-11 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-xs text-foreground/70 focus:outline-none"
                  />
                  <button
                    onClick={copyLink}
                    aria-label="کپی لینک"
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all",
                      copied
                        ? "bg-green-400 text-white"
                        : "bg-gradient-to-br from-pink to-purple text-white hover:scale-105 hover:neon-pink"
                    )}
                  >
                    {copied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                <div>
                  <p className="text-lg font-bold text-pink-light">۳</p>
                  <p className="text-[10px] text-foreground/55">دعوت شده</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gold" style={{ color: "#ffd85c" }}>
                    ۱٬۵۰۰
                  </p>
                  <p className="text-[10px] text-foreground/55">امتیاز کسب شده</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-purple" style={{ color: "#b95cff" }}>
                    ۲
                  </p>
                  <p className="text-[10px] text-foreground/55">خرید موفق</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
