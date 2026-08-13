"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CCLogo } from "@/components/ui-custom/cc-logo";

export function LoginModal() {
  const { isLoginOpen, closeLogin } = useUI();
  const { toast } = useToast();
  const [mounted, setMounted] = React.useState(false);
  const [mode, setMode] = React.useState<"login" | "register">("login");
  const [showPass, setShowPass] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!isLoginOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLogin();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isLoginOpen, closeLogin]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[85] flex items-center justify-center p-4 transition-all duration-300",
        isLoginOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isLoginOpen}
    >
      <div
        onClick={closeLogin}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={mode === "login" ? "ورود" : "ثبت نام"}
        className={cn(
          "relative z-10 w-full max-w-md overflow-hidden rounded-[28px] transition-all duration-300",
          isLoginOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.5), 0 0 50px rgba(255, 79, 135, 0.25)",
        }}
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-pink/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-purple/30 blur-3xl" />

        {/* Header */}
        <div className="relative flex flex-col items-center gap-2 px-6 pt-7 pb-4">
          <button
            onClick={closeLogin}
            aria-label="بستن"
            className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
            <CCLogo className="h-7 w-7 text-white" />
          </span>
          <h2
            className="mt-1 text-xl font-bold text-white"
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            {mode === "login" ? "ورود به حساب" : "ساخت حساب جدید"}
          </h2>
          <p className="text-xs text-foreground/55">
            {mode === "login"
              ? "به CHANEL BEAUTY خوش آمدید"
              : "عضو خانواده لوکس زیبایی شوید"}
          </p>
        </div>

        {/* Tabs */}
        <div className="relative mx-6 mb-4 flex rounded-full border border-white/10 bg-white/5 p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "flex-1 rounded-full py-2 text-sm font-medium transition-all",
                mode === m
                  ? "bg-gradient-to-l from-pink to-purple text-white neon-pink"
                  : "text-foreground/60 hover:text-white"
              )}
            >
              {m === "login" ? "ورود" : "ثبت نام"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            closeLogin();
          }}
          className="relative space-y-3 px-6 pb-6"
        >
          {mode === "register" && (
            <Field
              icon={User}
              type="text"
              placeholder="نام و نام خانوادگی"
              name="name"
            />
          )}
          <Field
            icon={Mail}
            type="email"
            placeholder="ایمیل"
            name="email"
            dir="ltr"
          />
          {mode === "register" && (
            <Field
              icon={Phone}
              type="tel"
              placeholder="شماره موبایل"
              name="phone"
              dir="ltr"
            />
          )}
          <div className="relative">
            <Field
              icon={Lock}
              type={showPass ? "text" : "password"}
              placeholder="رمز عبور"
              name="password"
              dir="ltr"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? "پنهان کردن رمز" : "نمایش رمز"}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 transition-colors hover:text-pink-light"
            >
              {showPass ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {mode === "login" && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-foreground/60">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 accent-pink"
                />
                مرا به خاطر بسپار
              </label>
              <button
                type="button"
                onClick={() =>
                  toast({
                    title: "بازیابی رمز عبور",
                    description:
                      "لینک بازیابی رمز عبور به ایمیل شما ارسال شد (نمایشی).",
                  })
                }
                className="text-pink-light hover:underline"
              >
                فراموشی رمز عبور؟
              </button>
            </div>
          )}

          <button
            type="submit"
            className="btn-pink-gradient mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
          >
            <Sparkles className="h-4 w-4" />
            {mode === "login" ? "ورود به حساب" : "ایجاد حساب"}
          </button>

          <p className="pt-2 text-center text-[11px] text-foreground/45">
            با ورود یا ثبت نام، قوانین و حریم خصوصی CHANEL BEAUTY را می‌پذیرید.
          </p>
        </form>
      </div>
    </div>,
    document.body
  );
}

function Field({
  icon: Icon,
  ...props
}: {
  icon: React.ComponentType<{ className?: string }>;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
      <input
        {...props}
        className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pr-10 pl-10 text-sm text-foreground placeholder:text-foreground/40 backdrop-blur-md transition-all focus:border-pink/50 focus:bg-white/8 focus:outline-none focus:ring-2 focus:ring-pink/30"
      />
    </div>
  );
}
