"use client";

import * as React from "react";
import { Mail, Send, Check, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CCLogo } from "@/components/ui-custom/cc-logo";

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "ایمیل نامعتبر",
        description: "لطفاً یک ایمیل معتبر وارد کنید.",
        variant: "destructive",
      });
      return;
    }
    setSubmitted(true);
    toast({
      title: "ثبت‌نام موفق! ✨",
      description: "شما در خبرنامه CHANEL BEAUTY عضو شدید.",
    });
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      <div
        className="relative overflow-hidden rounded-[28px] p-8 sm:p-12"
        style={{
          background:
            "linear-gradient(120deg, rgba(185,92,255,0.14) 0%, rgba(255,79,135,0.14) 50%, rgba(0,201,255,0.10) 100%)",
          border: "1px solid rgba(255,255,255,0.14)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-purple/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-pink/30 blur-3xl" />
        <Sparkles className="pointer-events-none absolute left-12 top-10 h-5 w-5 animate-sparkle text-white/50" />
        <Sparkles
          className="pointer-events-none absolute right-1/4 bottom-12 h-4 w-4 animate-sparkle text-white/40"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:text-right">
          {/* Left: brand + copy */}
          <div className="max-w-xl flex-1">
            <div className="mb-4 flex items-center justify-center gap-2 lg:justify-start">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
                <CCLogo className="h-6 w-6 text-white" />
              </span>
              <div className="flex flex-col leading-none">
                <span
                  className="text-base font-bold tracking-[0.3em] text-white"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  CHANEL
                </span>
                <span className="text-[9px] font-light tracking-[0.4em] text-pink-light">
                  BEAUTY
                </span>
              </div>
            </div>
            <h2
              className="text-2xl font-bold leading-tight text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              عضو خبرنامه لوکس ما شوید
            </h2>
            <p className="mt-3 text-sm text-foreground/70 sm:text-base">
              جدیدترین محصولات، تخفیف‌های ویژه و راهنماهای زیبایی را اولین نفر
              دریافت کنید و <span className="font-bold text-pink-light">۱۵٪ تخفیف</span> اولین خرید خود را بگیرید.
            </p>
          </div>

          {/* Right: form */}
          <div className="w-full max-w-md flex-1">
            {submitted ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-green-400/30 bg-green-400/10 p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400/20 text-green-400">
                  <Check className="h-6 w-6" />
                </span>
                <p className="text-sm font-bold text-white">
                  خوش آمدید به خانواده CHANEL BEAUTY!
                </p>
                <p className="text-xs text-foreground/60">
                  کد تخفیف ۱۵٪ به ایمیل شما ارسال شد.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل خود را وارد کنید"
                    dir="ltr"
                    className="h-12 w-full rounded-full border border-white/10 bg-white/5 pr-10 pl-4 text-sm text-foreground placeholder:text-foreground/40 backdrop-blur-md transition-all focus:border-pink/50 focus:bg-white/8 focus:outline-none focus:ring-2 focus:ring-pink/30"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-pink-gradient flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
                >
                  <Send className="h-4 w-4" />
                  عضویت
                </button>
              </form>
            )}
            <p className="mt-3 text-center text-[11px] text-foreground/45">
              با عضویت، قوانین حریم خصوصی ما را می‌پذیرید.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
