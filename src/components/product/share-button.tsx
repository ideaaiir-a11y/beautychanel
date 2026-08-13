"use client";

import * as React from "react";
import { Share2, Copy, Check, Twitter, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function ShareButton({
  productName,
  productId,
  accent,
}: {
  productName: string;
  productId: string;
  accent: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const { toast } = useToast();
  const popoverRef = React.useRef<HTMLDivElement>(null);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/?product=${productId}`
      : "";

  const shareText = `${productName} — از فروشگاه CHANEL BEAUTY`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: "لینک کپی شد ✓",
        description: "لینک محصول در کلیپ‌بورد شما ذخیره شد.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "خطا در کپی",
        description: "لطفاً لینک را دستی کپی کنید.",
        variant: "destructive",
      });
    }
  };

  const socials = [
    {
      icon: Send,
      label: "تلگرام",
      href: `https://t.me/share/url?url=${encodeURIComponent(
        shareUrl
      )}&text=${encodeURIComponent(shareText)}`,
      color: "#00cfff",
    },
    {
      icon: MessageCircle,
      label: "واتساپ",
      href: `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
      color: "#25D366",
    },
    {
      icon: Twitter,
      label: "ایکس",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}&url=${encodeURIComponent(shareUrl)}`,
      color: "#fff",
    },
  ];

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="اشتراک‌گذاری"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
      >
        <Share2 className="h-4 w-4" />
      </button>

      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 w-48 overflow-hidden rounded-2xl border border-white/12 p-2 backdrop-blur-xl"
          style={{
            background: "rgba(13, 14, 27, 0.97)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          }}
        >
          <p className="px-2 py-1.5 text-[10px] font-medium text-foreground/50">
            اشتراک‌گذاری محصول
          </p>
          <div className="space-y-0.5">
            {socials.map((s, i) => {
              const Icon = s.icon;
              return (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-2 py-2 text-xs text-foreground/80 transition-all hover:bg-white/8"
                >
                  <Icon className="h-4 w-4" style={{ color: s.color }} />
                  {s.label}
                </a>
              );
            })}
            <button
              onClick={copyLink}
              className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-xs text-foreground/80 transition-all hover:bg-white/8"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4 text-pink-light" />
              )}
              {copied ? "کپی شد" : "کپی لینک"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
