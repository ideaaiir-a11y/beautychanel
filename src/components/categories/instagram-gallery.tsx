"use client";

import { Instagram, Heart, MessageCircle, ArrowLeft } from "lucide-react";

const posts = [
  {
    id: "g1",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #ff4f8744 0%, #ff9fbd33 100%)",
    likes: "۲٫۴k",
    comments: "۱۸۹",
    label: "عطر جدید Coco",
  },
  {
    id: "g2",
    emoji: "💄",
    gradient: "linear-gradient(135deg, #00e5ff44 0%, #00cfff33 100%)",
    likes: "۳٫۱k",
    comments: "۲۴۵",
    label: "کلکسیون رژ لب",
  },
  {
    id: "g3",
    emoji: "💧",
    gradient: "linear-gradient(135deg, #ffd85c44 0%, #ff9fbd33 100%)",
    likes: "۱٫۸k",
    comments: "۱۳۲",
    label: "روتین پوستی",
  },
  {
    id: "g4",
    emoji: "✨",
    gradient: "linear-gradient(135deg, #b95cff44 0%, #ff9fbd33 100%)",
    likes: "۴٫۲k",
    comments: "۳۰۱",
    label: "آموزش آرایش",
  },
  {
    id: "g5",
    emoji: "👁️",
    gradient: "linear-gradient(135deg, #ff4f8744 0%, #b95cff33 100%)",
    likes: "۲٫۹k",
    comments: "۲۱۴",
    label: "آرایش چشم پاییز",
  },
  {
    id: "g6",
    emoji: "🎨",
    gradient: "linear-gradient(135deg, #fff06a44 0%, #ff4f8733 100%)",
    likes: "۳٫۵k",
    comments: "۲۶۷",
    label: "ترندهای فصل",
  },
];

export function InstagramGallery() {
  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
          <Instagram className="h-3.5 w-3.5" />
          @chanel.beauty
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          ما را در اینستاگرام دنبال کنید
        </h2>
        <p className="text-sm text-foreground/60">
          الهام‌بخش‌ترین لحظات زیبایی را با ما تجربه کنید
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-white/10"
            style={{ background: post.gradient }}
          >
            {/* Emoji visual */}
            <div className="flex h-full items-center justify-center">
              <span className="text-5xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110 sm:text-6xl">
                {post.emoji}
              </span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex items-center gap-4 text-white">
                <span className="flex items-center gap-1 text-sm font-bold">
                  <Heart className="h-4 w-4 fill-pink text-pink" />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1 text-sm font-bold">
                  <MessageCircle className="h-4 w-4 text-cyan" />
                  {post.comments}
                </span>
              </div>
              <p className="px-2 text-center text-xs font-medium text-white">
                {post.label}
              </p>
              <Instagram className="h-5 w-5 text-white/80" />
            </div>
          </article>
        ))}
      </div>

      {/* Follow CTA */}
      <div className="mt-8 flex justify-center">
        <a
          href="https://instagram.com/chanel.beauty"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-pink to-purple px-6 py-3 text-sm font-bold text-white neon-pink transition-all hover:scale-105"
        >
          <Instagram className="h-4 w-4" />
          دنبال کردن @chanel.beauty
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </a>
      </div>
    </section>
  );
}
