"use client";

import * as React from "react";
import { Home, Package, Search, Bot, User } from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

const items = [
  { id: "home", label: "خانه", icon: Home, href: "#home", action: undefined },
  { id: "products", label: "محصولات", icon: Package, href: "#products", action: undefined },
  { id: "search", label: "جستجو", icon: Search, action: "search" },
  { id: "assistant", label: "دستیار", icon: Bot, href: "#assistant", action: "assistant" },
  { id: "profile", label: "پروفایل", icon: User, action: "login" },
] as const;

export function MobileNav() {
  const { openSearch, openDashboard, openAssistant } = useUI();

  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      style={{
        background: "rgba(8, 9, 20, 0.85)",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        borderTop: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow: "0 -8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div className="flex items-stretch justify-around px-2 py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isCenter = item.id === "search";
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.action === "search") openSearch();
                else if (item.action === "login") openDashboard();
                else if (item.action === "assistant") openAssistant();
                else if (item.id === "home") {
                  const el = document.getElementById("home");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item.href) {
                  const el = document.getElementById(item.href.replace("#", ""));
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              aria-label={item.label}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-all",
                isCenter
                  ? "relative"
                  : "text-foreground/60 active:bg-white/5 active:text-pink-light"
              )}
            >
              {isCenter ? (
                <span className="flex h-11 w-11 -translate-y-3 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white neon-pink">
                  <Icon className="h-5 w-5" />
                </span>
              ) : (
                <Icon className="h-5 w-5" />
              )}
              <span
                className={cn(
                  "text-[10px] font-medium",
                  isCenter && "-mt-2.5"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
