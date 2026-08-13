"use client";

import * as React from "react";
import { dockNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useUI } from "@/lib/ui-store";

export function FloatingNavigation() {
  const [active, setActive] = React.useState("home");
  const openAssistant = useUI((s) => s.openAssistant);
  const openDashboard = useUI((s) => s.openDashboard);

  // Track scroll position to highlight active section
  React.useEffect(() => {
    const ids = ["home", "products", "categories", "blog"];
    const onScroll = () => {
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="ناوبری سریع"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 rounded-[28px] p-2 lg:flex"
      style={{
        background: "rgba(13, 14, 27, 0.7)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow:
          "0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {dockNav.map((item) => {
        const isActive = active === item.id;
        return (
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
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300",
              isActive
                ? "bg-gradient-to-br from-pink to-purple text-white neon-pink"
                : "text-foreground/60 hover:bg-white/8 hover:text-pink-light"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.badge && (
              <span className="absolute -right-1 -top-1 flex h-4 items-center justify-center rounded-full bg-pink px-1 text-[8px] font-bold text-white neon-pink">
                {item.badge}
              </span>
            )}
            {/* Tooltip label */}
            <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-lg bg-black/80 px-2.5 py-1 text-xs text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-hover:-translate-x-1">
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
