"use client";

import * as React from "react";
import { Star, MessageSquare, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
};

const SEED_REVIEWS: Record<string, Review[]> = {
  default: [
    {
      id: "r1",
      name: "نگار م.",
      rating: 5,
      text: "کیفیت محصول فوق‌العاده است! کاملاً اورجینال و بسته‌بندی شیک.",
      date: "۲ هفته پیش",
    },
    {
      id: "r2",
      name: "سارا ا.",
      rating: 5,
      text: "عالی بود، ماندگاری و رایحه‌اش بی‌نظیره. حتماً دوباره می‌خرم.",
      date: "۱ ماه پیش",
    },
  ],
};

const STORAGE_PREFIX = "chanel-reviews-";

function loadUserReviews(productId: string): Review[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + productId);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUserReviews(productId: string, reviews: Review[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      STORAGE_PREFIX + productId,
      JSON.stringify(reviews)
    );
  } catch {
    /* ignore */
  }
}

export function ProductReviews({
  productId,
  accent,
}: {
  productId: string;
  accent: string;
}) {
  const { toast } = useToast();
  const [userReviews, setUserReviews] = React.useState<Review[]>([]);

  React.useEffect(() => {
    setUserReviews(loadUserReviews(productId));
  }, [productId]);

  const seedReviews = SEED_REVIEWS[productId] ?? SEED_REVIEWS.default;
  const reviews = [...userReviews, ...seedReviews];

  const [rating, setRating] = React.useState(5);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [name, setName] = React.useState("");
  const [text, setText] = React.useState("");
  const [showForm, setShowForm] = React.useState(false);

  const avg =
    reviews.length > 0
      ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
      : 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      toast({
        title: "لطفاً همه فیلدها را پر کنید",
        variant: "destructive",
      });
      return;
    }
    const newReview: Review = {
      id: "r" + Date.now(),
      name: name.trim(),
      rating,
      text: text.trim(),
      date: "همین الان",
    };
    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    saveUserReviews(productId, updated);
    setName("");
    setText("");
    setRating(5);
    setShowForm(false);
    toast({
      title: "نظر شما ثبت شد! ✨",
      description: "سپاس از بازخورد شما.",
    });
  };

  return (
    <div className="mt-5 border-t border-white/10 pt-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-pink-light" />
          <h4 className="text-sm font-bold text-white">نظرات کاربران</h4>
          <span className="text-xs text-foreground/50">
            ({new Intl.NumberFormat("fa-IR").format(reviews.length)} نظر)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-white">
            {new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(
              avg
            )}
          </span>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "h-3 w-3",
                  s <= Math.round(avg)
                    ? "fill-[#ffd85c] text-[#ffd85c]"
                    : "text-foreground/30"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Reviews list */}
      <div className="mb-4 max-h-40 space-y-3 overflow-y-auto pl-1">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
          >
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
                  }}
                >
                  {r.name.charAt(0)}
                </span>
                <span className="text-xs font-bold text-white">{r.name}</span>
              </div>
              <span className="text-[10px] text-foreground/40">{r.date}</span>
            </div>
            <div className="mb-1.5 flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "h-2.5 w-2.5",
                    s <= r.rating
                      ? "fill-[#ffd85c] text-[#ffd85c]"
                      : "text-foreground/30"
                  )}
                />
              ))}
            </div>
            <p className="text-xs leading-relaxed text-foreground/75">{r.text}</p>
          </div>
        ))}
      </div>

      {/* Add review form / button */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-2.5 text-xs font-medium text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          ثبت نظر جدید
        </button>
      ) : (
        <form
          onSubmit={submit}
          className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          {/* Star selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-foreground/60">امتیاز شما:</span>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`${s} ستاره`}
                >
                  <Star
                    className={cn(
                      "h-5 w-5 transition-transform hover:scale-110",
                      s <= (hoverRating || rating)
                        ? "fill-[#ffd85c] text-[#ffd85c]"
                        : "text-foreground/30"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
          {/* Name */}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="نام شما"
            className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          />
          {/* Text */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="نظر خود را بنویسید..."
            rows={2}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 rounded-full border border-white/10 bg-white/5 py-2 text-xs font-medium text-foreground/70 transition-all hover:bg-white/10"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-pink to-purple py-2 text-xs font-bold text-white transition-all hover:neon-pink"
            >
              <Send className="h-3.5 w-3.5" />
              ثبت نظر
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
