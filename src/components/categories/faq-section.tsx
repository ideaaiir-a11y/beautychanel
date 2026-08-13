"use client";

import * as React from "react";
import { ChevronDown, HelpCircle, MessageCircleQuestion } from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const faqs = [
  {
    id: "f1",
    q: "آیا محصولات شما اورجینال و اصل هستند؟",
    a: "بله، تمامی محصولات CHANEL BEAUTY مستقیم از منابع رسمی و معتبر تأمین می‌شوند و دارای اصالت تضمینی هستند. در صورت عدم رضایت، تا ۷ روز امکان بازگشت کالا وجود دارد.",
  },
  {
    id: "f2",
    q: "زمان ارسال سفارش‌ها چقدر است؟",
    a: "سفارش‌های داخل تهران طی ۲۴ تا ۴۸ ساعت و سایر شهرها بین ۲ تا ۵ روز کاری از طریق پست پیشتاز ارسال می‌شوند. برای سفارش‌های بالای ۵ میلیون تومان، ارسال رایگان است.",
  },
  {
    id: "f3",
    q: "شرایط بازگشت کالا چیست؟",
    a: "شما می‌توانید تا ۷ روز پس از تحویل سفارش، در صورت عدم استفاده و حفظ بسته‌بندی اصلی، کالا را بازگردانید. مبلغ پرداختی پس از بررسی، به حساب شما واریز می‌شود.",
  },
  {
    id: "f4",
    q: "چه روش‌های پرداختی در دسترس است؟",
    a: "پرداخت آنلاین از طریق درگاه‌های امن بانکی (تمام کارت‌های بانکی عضو شتاب) و همچنین پرداخت در محل (نقدی هنگام تحویل) برای شهرهای منتخب پشتیبانی می‌شود.",
  },
  {
    id: "f5",
    q: "چگونه می‌توانم سفارش خود را پیگیری کنم؟",
    a: "پس از ثبت سفارش، کد پیگیری به شماره موبایل شما پیامک می‌شود. همچنین می‌توانید از طریق دستیار هوشمند یا بخش «پیگیری سفارش» در حساب کاربری، وضعیت سفارش را بررسی کنید.",
  },
  {
    id: "f6",
    q: "آیا مشاوره آرایشی رایگان ارائه می‌دهید؟",
    a: "بله، تیم متخصص پوست و آرایش ما آماده مشاوره رایگان است. می‌توانید از طریق دستیار هوشمند یا تماس تلفنی (۰۲۱-۱۲۳۴۵۶۷۸) سوالات خود را مطرح کنید.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>("f1");

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple/30 bg-purple/10 px-3 py-1 text-xs font-medium text-purple">
          <HelpCircle className="h-3.5 w-3.5" />
          سوالات متداول
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          پاسخ به پرسش‌های شما
        </h2>
        <p className="text-sm text-foreground/60">
          رایج‌ترین سوالات مشتریان درباره محصولات و خدمات ما
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Accordion */}
        <div className="space-y-3 lg:col-span-3">
          {faqs.map((f) => {
            const isOpen = openId === f.id;
            return (
              <div
                key={f.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white/[0.04] backdrop-blur-xl transition-all duration-300",
                  isOpen
                    ? "border-pink/40 neon-pink"
                    : "border-white/10 hover:border-white/20"
                )}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : f.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-right"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all",
                        isOpen
                          ? "bg-gradient-to-br from-pink to-purple text-white"
                          : "bg-white/5 text-foreground/60"
                      )}
                    >
                      ؟
                    </span>
                    <span className="text-sm font-bold text-white sm:text-base">
                      {f.q}
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-pink-light transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 pr-[3.75rem] text-sm leading-relaxed text-foreground/70">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side help card */}
        <div className="lg:col-span-2">
          <div
            className="sticky top-24 overflow-hidden rounded-2xl border border-white/12 p-6 backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,79,135,0.10) 0%, rgba(185,92,255,0.08) 100%)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            }}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pink/20 blur-3xl" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
                <MessageCircleQuestion className="h-6 w-6 text-white" />
              </span>
              <h3
                className="mt-4 text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                پاسخ خود را پیدا نکردید؟
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات شماست. از طریق
                دستیار هوشمند یا تماس مستقیم با ما در ارتباط باشید.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="tel:02112345678"
                  dir="ltr"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2.5 text-sm font-medium text-white transition-all hover:border-pink/40 hover:bg-pink/10"
                >
                  تماس: ۰۲۱-۱۲۳۴۵۶۷۸
                </a>
                <button
                  onClick={() => useUI.getState().openAssistant()}
                  className="btn-pink-gradient flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
                >
                  گفتگو با دستیار هوشمند
                </button>
                <button
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("open-order-tracking"))
                  }
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-2.5 text-sm font-medium text-white transition-all hover:border-pink/40 hover:bg-pink/10"
                >
                  پیگیری سفارش
                </button>
              </div>

              <div className="mt-5 flex items-center justify-center gap-4 border-t border-white/10 pt-4 text-[11px] text-foreground/55">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  آنلاین
                </span>
                <span>پاسخ سریع</span>
                <span>پشتیبانی ۲۴/۷</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
