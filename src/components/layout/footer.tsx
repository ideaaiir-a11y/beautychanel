"use client";

import { CCLogo } from "@/components/ui-custom/cc-logo";
import { Phone, Mail, MapPin, Instagram, Send, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-8 border-t border-white/10"
      style={{
        background:
          "linear-gradient(180deg, rgba(13,14,27,0.6) 0%, rgba(8,9,20,0.95) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-3">
              <CCLogo className="h-8 w-8 text-white" />
              <div className="flex flex-col leading-none">
                <span
                  className="text-lg font-bold tracking-[0.3em] text-white"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  CHANEL
                </span>
                <span className="text-[10px] font-light tracking-[0.5em] text-pink-light">
                  BEAUTY
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/60">
              فروشگاه آنلاین لوازم آرایشی و مراقبت از پوست اورجینال شنل.
              زیبایی واقعی با اصالت تضمینی.
            </p>
            <div className="mt-4 flex items-center gap-2">
              {[
                { Icon: Instagram, label: "اینستاگرام" },
                { Icon: Send, label: "تلگرام" },
                { Icon: MessageCircle, label: "پیام‌رسان" },
              ].map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="https://instagram.com/chanel.beauty"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <FooterCol
            title="دسترسی سریع"
            links={[
              { label: "خانه", href: "#home" },
              { label: "محصولات", href: "#products" },
              { label: "دسته‌بندی‌ها", href: "#categories" },
              { label: "وبلاگ", href: "#blog" },
              { label: "درباره ما", href: "#about" },
            ]}
          />
          <FooterCol
            title="خدمات مشتریان"
            links={[
              { label: "تماس با ما", href: "#contact" },
              { label: "پیگیری سفارش", href: "#contact" },
              { label: "بازگشت کالا", href: "#contact" },
              { label: "سوالات متداول", href: "#contact" },
              { label: "شرایط ارسال", href: "#contact" },
            ]}
          />

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h4
              className="mb-4 text-sm font-bold text-white"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              ارتباط با ما
            </h4>
            <ul className="space-y-3 text-sm text-foreground/65">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-pink-light" />
                <span dir="ltr">021-12345678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-pink-light" />
                <span dir="ltr">info@chanel-beauty.ir</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-light" />
                <span>تهران، خیابان ولیعصر، پاساژ لوکس بیوتی</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-foreground/50 sm:flex-row">
          <p>
            © ۱۴۰۳ CHANEL BEAUTY — تمامی حقوق محفوظ است.
          </p>
          <p className="flex items-center gap-1.5">
            ساخته شده با
            <span className="text-pink">♥</span>
            برای زیبایی شما
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4
        className="mb-4 text-sm font-bold text-white"
        style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
      >
        {title}
      </h4>
      <ul className="space-y-2.5 text-sm text-foreground/65">
        {links.map((l, i) => (
          <li key={i}>
            <a
              href={l.href}
              className="transition-colors hover:text-pink-light"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
