"use client";

import { Clock, ArrowLeft, Newspaper } from "lucide-react";
import { blogPosts } from "@/data/blog";

export function BlogSection() {
  return (
    <section
      id="blog"
      className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16"
    >
      {/* Header */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:mb-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl glass neon-purple">
            <Newspaper className="h-5 w-5 text-purple" style={{ color: "#b95cff" }} />
          </span>
          <div>
            <h2
              className="text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              مجله زیبایی
            </h2>
            <p className="text-sm text-foreground/60">
              جدیدترین مقالات و راهنماهای آرایشی
            </p>
          </div>
        </div>
        <a
          href="#blog"
          className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/80 transition-all hover:border-purple/40 hover:bg-purple/10 hover:text-purple"
        >
          همه مقالات
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </a>
      </div>

      {/* Blog grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
            style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${post.accent}33`;
              e.currentTarget.style.borderColor = `${post.accent}66`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            {/* Image area */}
            <div
              className="relative flex h-44 items-center justify-center overflow-hidden"
              style={{ background: post.gradient }}
            >
              <div
                className="pointer-events-none absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-50 blur-2xl"
                style={{ background: post.accent }}
              />
              <span className="relative text-6xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110">
                {post.emoji}
              </span>
              <span
                className="absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md"
                style={{
                  background: `${post.accent}cc`,
                  boxShadow: `0 0 16px ${post.accent}88`,
                }}
              >
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-col p-5">
              <div className="mb-2 flex items-center gap-3 text-[11px] text-foreground/50">
                <span>{post.date}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>
              <h3
                className="text-base font-bold leading-tight text-white transition-colors group-hover:text-pink-light sm:text-lg"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-foreground/60">
                {post.excerpt}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
                <span className="text-[11px] text-foreground/50">
                  {post.author}
                </span>
                <a
                  href="#blog"
                  className="flex items-center gap-1 text-xs font-semibold transition-colors"
                  style={{ color: post.accent }}
                >
                  ادامه مطلب
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
