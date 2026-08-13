"use client";

import { Instagram, Send, MessageCircle, Twitter } from "lucide-react";

const socials = [
  {
    icon: Instagram,
    label: "اینستاگرام",
    href: "#",
    color: "#ff4f87",
    hoverClass: "hover:bg-gradient-to-br hover:from-[#ff4f87] hover:to-[#b95cff]",
  },
  {
    icon: Send,
    label: "تلگرام",
    href: "#",
    color: "#00cfff",
    hoverClass: "hover:bg-[#00cfff]",
  },
  {
    icon: MessageCircle,
    label: "واتساپ",
    href: "#",
    color: "#25D366",
    hoverClass: "hover:bg-[#25D366]",
  },
  {
    icon: Twitter,
    label: "ایکس",
    href: "#",
    color: "#fff",
    hoverClass: "hover:bg-white hover:text-black",
  },
];

export function SocialBar() {
  return (
    <div
      className="fixed bottom-4 right-4 z-40 hidden flex-col gap-2 rounded-[24px] p-2 lg:flex"
      style={{
        background: "rgba(13, 14, 27, 0.7)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        boxShadow:
          "0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {socials.map((s, i) => (
        <a
          key={i}
          href={s.href}
          aria-label={s.label}
          className={`group flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-foreground/70 transition-all duration-300 hover:scale-110 hover:text-white ${s.hoverClass}`}
        >
          <s.icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
