"use client";

import * as React from "react";
import {
  Search,
  Phone,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { mainNav } from "@/data/navigation";
import { CCLogo } from "@/components/ui-custom/cc-logo";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { useUI } from "@/lib/ui-store";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const cartCount = useCart((s) => s.count());
  const cartOpen = useCart((s) => s.setOpen);
  const wishCount = useWishlist((s) => s.count());
  const wishOpen = useWishlist((s) => s.setOpen);
  const openLogin = useUI((s) => s.openLogin);
  const openDashboard = useUI((s) => s.openDashboard);
  const openSearch = useUI((s) => s.openSearch);
  const openAssistant = useUI((s) => s.openAssistant);

  React.useEffect(() => setMounted(true), []);

  // Keyboard shortcut: Cmd/Ctrl+K to open search
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  const faNum = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility row */}
      <div className="glass-strong border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 lg:px-8">
          {/* Right: Phone (RTL = visually right) */}
          <div className="flex items-center gap-3">
            <a
              href="tel:02112345678"
              className="flex items-center gap-2 text-xs text-foreground/70 transition-colors hover:text-pink-light sm:text-sm"
              dir="ltr"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pink/15 text-pink neon-pink">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium tracking-wider">021-12345678</span>
            </a>
          </div>

          {/* Center: Logo */}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-0.5">
              <CCLogo className="h-7 w-7 text-white" />
              <div className="flex flex-col items-center leading-none">
                <span
                  className="text-base font-bold tracking-[0.35em] text-white sm:text-lg"
                  style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
                >
                  CHANEL
                </span>
                <span className="text-[9px] font-light tracking-[0.5em] text-pink-light sm:text-[10px]">
                  BEAUTY
                </span>
              </div>
            </div>
          </div>

          {/* Left: theme toggle + actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="تغییر تم"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink"
            >
              {mounted &&
                (theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                ))}
            </button>

            <button
              aria-label="اعلان‌ها"
              className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light sm:flex"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pink text-[9px] font-bold text-white neon-pink">
                ۳
              </span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="منو"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation row */}
      <div className="glass border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-2.5 lg:px-8">
          {/* Nav links - desktop */}
          <nav className="hidden flex-1 items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <a
                key={item.id}
                href={item.href}
               onClick={(e) => {
                 if (item.id === "assistant") {
                   e.preventDefault();
                   openAssistant();
                 } else if (item.id === "profile") {
                   e.preventDefault();
                   openDashboard();
                 }
               }}
               className="group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-foreground/75 transition-all hover:bg-white/8 hover:text-white"
             >
                <item.icon className="h-3.5 w-3.5 opacity-70 transition-colors group-hover:text-pink-light" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="flex items-center justify-center rounded-full bg-gradient-to-r from-pink to-purple px-1.5 py-0.5 text-[9px] font-bold text-white neon-pink">
                    {item.badge}
                  </span>
                )}
                <span className="pointer-events-none absolute -bottom-0.5 right-1/2 h-0.5 w-0 translate-x-1/2 rounded-full bg-gradient-to-r from-pink to-purple transition-all duration-300 group-hover:w-2/3" />
              </a>
            ))}
          </nav>

          {/* Search bar - desktop */}
          <button
            onClick={openSearch}
            className="relative hidden h-10 flex-1 max-w-md cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 pr-4 text-sm text-foreground/40 backdrop-blur-md transition-all hover:border-pink/40 hover:bg-white/8 lg:flex"
          >
            <Search className="h-4 w-4 text-foreground/40" />
            <span>جستجو در محصولات...</span>
            <kbd className="mr-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-foreground/50">⌘K</kbd>
          </button>

          {/* Search icon - mobile */}
          <button
            onClick={openSearch}
            aria-label="جستجو"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light lg:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Action icons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={openDashboard}
              aria-label="حساب کاربری"
              className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-medium text-foreground/85 transition-all hover:bg-white/10 hover:text-pink-light sm:px-4 sm:text-sm"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">حساب من</span>
            </button>

            <button
              onClick={() => wishOpen(true)}
              aria-label="علاقه‌مندی‌ها"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light"
            >
              <Heart className="h-4 w-4" />
              {wishCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-purple text-[9px] font-bold text-white neon-purple">
                  {faNum(wishCount)}
                </span>
              )}
            </button>

            <button
              onClick={() => cartOpen(true)}
              aria-label="سبد خرید"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition-all hover:bg-white/10 hover:text-pink-light"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pink text-[9px] font-bold text-white neon-pink">
                  {faNum(cartCount)}
                </span>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="glass-strong border-b border-white/10 lg:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-3">
            {mainNav.map((item) => (
              <a
                key={item.id}
                href={item.href}
               onClick={(e) => {
                 setMobileOpen(false);
                 if (item.id === "assistant") {
                   e.preventDefault();
                   openAssistant();
                 } else if (item.id === "profile") {
                   e.preventDefault();
                   openDashboard();
                 }
               }}
               className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-foreground/85 transition-all hover:bg-white/8 hover:text-pink-light"
             >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5">
                  <item.icon className="h-4 w-4" />
                </span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className="mr-auto flex items-center justify-center rounded-full bg-gradient-to-r from-pink to-purple px-2 py-0.5 text-[9px] font-bold text-white neon-pink">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
