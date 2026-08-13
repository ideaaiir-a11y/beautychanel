"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, X, Send, Sparkles, Package, Truck, Gift, Palette } from "lucide-react";
import { AIChatDrawer } from "./ai-chat-drawer";
import { useUI } from "@/lib/ui-store";
import { products, type Product } from "@/data/products";
import { formatToman } from "@/lib/format";
import { useCart } from "@/lib/cart-store";

type Msg = { role: "user" | "assistant"; content: string; products?: Product[] };

// Map common Persian queries to product categories so the assistant can surface
// recommendation cards even when the chat backend is unavailable.
const KEYWORD_RULES: { test: RegExp; categoryIds: string[] }[] = [
  { test: /عطر|ادکلن|پرفیوم|رایحه/, categoryIds: ["perfume"] },
  { test: /رژ\s*لب|لب/, categoryIds: ["lipstick"] },
  { test: /کرم|پوست|مراقبت|جوانساز|آبرسان|سرم|هیالورون|چروک/, categoryIds: ["skincare"] },
  { test: /چشم|سایه|پالت/, categoryIds: ["eye"] },
  { test: /صورت|فاندیشن|پودر|کانسیلر/, categoryIds: ["face"] },
  { test: /براش|ابزار/, categoryIds: ["tools"] },
];

function matchProducts(text: string): Product[] {
  const matchedCategories = new Set<string>();
  for (const rule of KEYWORD_RULES) {
    if (rule.test.test(text)) {
      rule.categoryIds.forEach((c) => matchedCategories.add(c));
    }
  }
  let ids: string[];
  if (matchedCategories.size > 0) {
    ids = products.filter((p) => matchedCategories.has(p.categoryId)).map((p) => p.id);
  } else if (/هدیه/.test(text)) {
    // No specific category — suggest the most loved products as a gift.
    ids = ["p1", "p3", "p5"];
  } else {
    return [];
  }
  const unique = [...new Set(ids)];
  return unique
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);
}

const SUGGESTIONS = [
  "بهترین عطر زنانه شنل چیست؟",
  "برای پوست خشک چه کرمی پیشنهاد می‌دهی؟",
  "شرایط ارسال و ضمانت چگونه است؟",
  "رژ لب ماندگار معرفی کن",
];

const QUICK_ACTIONS = [
  {
    icon: Package,
    label: "پیگیری سفارش",
    prompt: "چطور می‌توانم سفارشم را پیگیری کنم؟",
  },
  {
    icon: Palette,
    label: "توصیه محصول",
    prompt: "یک محصول لوکس برای هدیه به مادرم پیشنهاد بده",
  },
  {
    icon: Truck,
    label: "ارسال",
    prompt: "زمان و هزینه ارسال چقدر است؟",
  },
  {
    icon: Gift,
    label: "کد تخفیف",
    prompt: "آیا کد تخفیفی دارید؟",
  },
];

export function AIAssistant() {
  const isAssistantOpen = useUI((s) => s.isAssistantOpen);
  const closeAssistant = useUI((s) => s.closeAssistant);
  const open = isAssistantOpen;
  const [messages, setMessages] = React.useState<Msg[]>([
    {
      role: "assistant",
      content:
        "سلام و درود به شما 💕\nمن دستیار هوشمند CHANEL BEAUTY هستم. در انتخاب محصولات آرایشی و مراقبت از پوست کمکتان می‌کنم. چطور می‌توانم کمک کنم؟",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [available, setAvailable] = React.useState(true);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  // Probe the chat endpoint so the "online" badge reflects real availability.
  React.useEffect(() => {
    let active = true;
    fetch("/api/chat", { method: "GET" })
      .then((r) => r.json())
      .then((d) => {
        if (active && d && typeof d.available === "boolean") {
          setAvailable(d.available);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply =
        data.reply ??
        (data.error
          ? "متأسفم، الان نمی‌توانم پاسخ دهم. لطفاً کمی بعد دوباره تلاش کنید."
          : "پاسخی دریافت نشد.");
      // When the backend returns product ids, prefer those; otherwise fall back
      // to local keyword matching so cards still render without a backend.
      const backendProducts = Array.isArray(data.products)
        ? (data.products as Product[]).filter((p) => products.some((x) => x.id === p.id))
        : [];
      const matchedProducts =
        backendProducts.length > 0 ? backendProducts : matchProducts(content);
      setMessages((m) => [
        ...m,
        { role: "assistant", content: reply, products: matchedProducts },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "اتصال به سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.",
          products: matchProducts(content),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating widget button */}
      <button
        onClick={() => useUI.getState().openAssistant()}
        aria-label="باز کردن دستیار هوشمند"
        className="group fixed bottom-20 left-4 z-40 flex items-center gap-3 rounded-full p-2 pl-4 transition-all duration-300 hover:scale-105 lg:bottom-6 lg:left-6"
        style={{
          background: "rgba(13, 14, 27, 0.7)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 79, 135, 0.4)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.4), 0 0 30px rgba(255, 79, 135, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Robot avatar */}
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple animate-breathe">
          <Bot className="h-6 w-6 text-white" />
          {/* Online dot */}
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0D0E1B] bg-green-400" />
          {/* New badge */}
          <span className="absolute -right-2 -top-2 flex h-5 items-center justify-center rounded-full bg-gradient-to-r from-pink to-purple px-1.5 text-[9px] font-bold text-white neon-pink">
            جدید
          </span>
        </span>
        <span className="hidden flex-col items-start leading-tight sm:flex">
          <span className="text-sm font-bold text-white">دستیار هوشمند</span>
          <span
            className={`flex items-center gap-1 text-[11px] ${
              available ? "text-green-400" : "text-foreground/40"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                available ? "bg-green-400" : "bg-foreground/30"
              }`}
            />
            {available ? "آنلاین" : "غیرفعال"}
          </span>
        </span>
      </button>

      <AIChatDrawer open={open} onClose={closeAssistant}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-pink/20 to-purple/20 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <Bot className="h-5 w-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0D0E1B] bg-green-400" />
            </span>
            <div>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                دستیار هوشمند CHANEL
              </h3>
              <span
                className={`flex items-center gap-1 text-[11px] ${
                  available ? "text-green-400" : "text-foreground/40"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    available ? "bg-green-400 animate-pulse" : "bg-foreground/30"
                  }`}
                />
                {available ? "آنلاین · آماده پاسخگویی" : "غیرفعال در حال حاضر"}
              </span>
            </div>
          </div>
          <button
            onClick={closeAssistant}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick actions bar */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 px-3 py-2.5">
          {QUICK_ACTIONS.map((qa, i) => {
            const Icon = qa.icon;
            return (
              <button
                key={i}
                onClick={() => send(qa.prompt)}
                className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
              >
                <Icon className="h-3.5 w-3.5 text-pink-light" />
                {qa.label}
              </button>
            );
          })}
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
          style={{ maxHeight: "calc(100vh - 220px)" }}
        >
          {messages.map((m, i) => (
            <MessageBubble key={i} message={m} />
          ))}
          {loading && <TypingIndicator />}

          {/* Suggestions (only show at start) */}
          {messages.length <= 1 && !loading && (
            <div className="space-y-2 pt-2">
              <p className="flex items-center gap-1.5 text-xs text-foreground/50">
                <Sparkles className="h-3.5 w-3.5 text-pink-light" />
                پیشنهادهای رایج:
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => send(s)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-foreground/75 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/10 bg-black/20 p-4 backdrop-blur-md">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="سوال خود را بنویسید..."
              disabled={loading}
              className="h-12 flex-1 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-foreground placeholder:text-foreground/40 backdrop-blur-md transition-all focus:border-pink/50 focus:bg-white/8 focus:outline-none focus:ring-2 focus:ring-pink/30 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="ارسال"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white transition-all hover:scale-105 hover:neon-pink disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
          <p className="mt-2 text-center text-[10px] text-foreground/40">
            دستیار هوشمند با هوش مصنوعی قدرت گرفته است
          </p>
        </div>
      </AIChatDrawer>
    </>
  );
}

function MessageBubble({ message }: { message: Msg }) {
  const isUser = message.role === "user";
  return (
    <div
      className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {!isUser && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white">
          <Bot className="h-4 w-4" />
        </span>
      )}
      <div
        className={`max-w-[85%] space-y-2 ${
          isUser ? "items-end text-right" : "items-start"
        }`}
      >
        <div
          className={`whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? "rounded-bl-md bg-gradient-to-br from-pink to-purple text-white"
              : "rounded-br-md border border-white/10 bg-white/5 text-foreground/90"
          }`}
        >
          {message.content}
        </div>
        {message.products && message.products.length > 0 && (
          <ProductCardRow products={message.products} />
        )}
      </div>
    </div>
  );
}

function ProductCardRow({ products }: { products: Product[] }) {
  const addItem = useCart((s) => s.addItem);
  const openQuickView = useUI((s) => s.openQuickView);

  return (
    <div className="no-scrollbar flex max-w-[78vw] gap-2.5 overflow-x-auto pb-1">
      {products.map((p) => (
        <div
          key={p.id}
          className="group flex w-36 shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 text-right transition-all hover:-translate-y-1 hover:border-pink/40 hover:bg-pink/5"
        >
          <Link href={`/products/${p.id}`} className="flex flex-col items-center gap-1.5 text-center">
            <div
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl"
              style={{ background: p.gradient }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-16 w-16 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <span className="text-4xl">{p.emoji}</span>
              )}
            </div>
            <h4 className="line-clamp-2 text-[12px] font-bold leading-tight text-white">
              {p.name}
            </h4>
          </Link>
          <div className="mt-1 flex items-center justify-between px-0.5">
            <span className="text-[12px] font-bold" style={{ color: p.accent }}>
              {formatToman(p.price)}
            </span>
            {p.oldPrice && (
              <span className="text-[10px] text-foreground/40 line-through">
                {formatToman(p.oldPrice)}
              </span>
            )}
          </div>
          <div className="mt-2 flex gap-1.5">
            <button
              type="button"
              disabled={p.soldOut}
              onClick={() =>
                addItem({
                  id: p.id,
                  name: p.name,
                  price: p.price,
                  image: p.image,
                  emoji: p.emoji,
                  accent: p.accent,
                  category: p.category,
                })
              }
              className="flex-1 rounded-lg bg-gradient-to-l from-pink to-purple py-1.5 text-[11px] font-bold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {p.soldOut ? "ناموجود" : "افزودن"}
            </button>
            <button
              type="button"
              aria-label="نمایش سریع"
              onClick={() => openQuickView(p)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-pink/40 hover:text-pink-light"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-purple text-white">
        <Bot className="h-4 w-4" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-br-md border border-white/10 bg-white/5 px-4 py-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-pink [animation-delay:0ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-pink [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-pink [animation-delay:300ms]" />
      </div>
    </div>
  );
}
