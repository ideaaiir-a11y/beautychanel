"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Search, X, TrendingUp, ArrowLeft, SlidersHorizontal } from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { products } from "@/data/products";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";
import Link from "next/link";

const TRENDING_TERMS = ["عطر", "رژ لب", "کرم", "سرم", "پالت"];

const CATEGORY_FILTERS = [
  { id: "all", label: "همه" },
  { id: "perfume", label: "عطر" },
  { id: "lipstick", label: "آرایش لب" },
  { id: "face", label: "آرایش صورت" },
  { id: "skincare", label: "مراقبت پوست" },
  { id: "eye", label: "آرایش چشم" },
] as const;

const MIN_PRICE = 0;
const MAX_PRICE = 16000000;

export function SearchModal() {
  const { isSearchOpen, closeSearch, openQuickView } = useUI();
  const [mounted, setMounted] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("all");
  const [maxPrice, setMaxPrice] = React.useState(MAX_PRICE);
  const [showFilters, setShowFilters] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (isSearchOpen) {
      setQuery("");
      setCategory("all");
      setMaxPrice(MAX_PRICE);
      setShowFilters(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isSearchOpen]);

  React.useEffect(() => {
    if (!isSearchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isSearchOpen, closeSearch]);

  if (!mounted) return null;

  const q = query.trim().toLowerCase();
  const results = products.filter((p) => {
    const matchesQuery = q
      ? p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q))
      : true;
    const matchesCategory = category === "all" || p.categoryId === category;
    const matchesPrice = p.price <= maxPrice;
    return matchesQuery && matchesCategory && matchesPrice;
  });

  const activeFilters =
    (category !== "all" ? 1 : 0) + (maxPrice < MAX_PRICE ? 1 : 0);

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[8vh] transition-all duration-300",
        isSearchOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isSearchOpen}
    >
      <div
        onClick={closeSearch}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="جستجو در محصولات"
        className={cn(
          "relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] transition-all duration-300",
          isSearchOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.5), 0 0 50px rgba(255, 79, 135, 0.25)",
        }}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-5 w-5 text-pink-light" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در محصولات..."
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-foreground/40 focus:outline-none"
          />
          <button
            onClick={() => setShowFilters((v) => !v)}
            aria-label="فیلترها"
            className={cn(
              "relative flex h-9 w-9 items-center justify-center rounded-full border transition-all",
              showFilters || activeFilters > 0
                ? "border-pink/50 bg-pink/10 text-pink-light"
                : "border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilters > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink text-[9px] font-bold text-white">
                {new Intl.NumberFormat("fa-IR").format(activeFilters)}
              </span>
            )}
          </button>
          <button
            onClick={closeSearch}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="space-y-4 border-b border-white/10 bg-white/[0.02] px-5 py-4">
            {/* Category chips */}
            <div>
              <p className="mb-2 text-xs font-medium text-foreground/60">دسته‌بندی</p>
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {CATEGORY_FILTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={cn(
                      "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                      category === c.id
                        ? "bg-gradient-to-l from-pink to-purple text-white neon-pink"
                        : "border border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-foreground/60">
                  حداکثر قیمت
                </p>
                <span className="text-xs font-bold text-pink-light">
                  {maxPrice >= MAX_PRICE
                    ? "همه قیمت‌ها"
                    : formatToman(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={500000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-pink"
                style={{
                  background: `linear-gradient(to left, #ff4f87 ${
                    (maxPrice / MAX_PRICE) * 100
                  }%, rgba(255,255,255,0.1) ${(maxPrice / MAX_PRICE) * 100}%)`,
                }}
              />
              <div className="mt-1 flex justify-between text-[10px] text-foreground/40">
                <span>{formatToman(MIN_PRICE)}</span>
                <span>{formatToman(MAX_PRICE)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-h-[55vh] overflow-y-auto">
          {!q && category === "all" && maxPrice >= MAX_PRICE && (
            <div className="p-5">
              <p className="mb-3 flex items-center gap-1.5 text-xs text-foreground/50">
                <TrendingUp className="h-3.5 w-3.5" />
                جستجوهای پرطرفدار
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TERMS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setQuery(t)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-foreground/75 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 && (
            <div className="flex flex-col items-center gap-3 p-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <Search className="h-7 w-7 text-foreground/30" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  نتیجه‌ای یافت نشد
                </p>
                <p className="mt-1 text-xs text-foreground/55">
                  فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید
                </p>
              </div>
            </div>
          )}

          {results.length > 0 && (
            <div className="p-3">
              <p className="px-2 py-2 text-xs text-foreground/50">
                {new Intl.NumberFormat("fa-IR").format(results.length)} محصول یافت شد
              </p>
              <div className="space-y-1">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    onClick={() => closeSearch()}
                    className="group flex w-full items-center gap-3 rounded-2xl p-2 text-right transition-all hover:bg-white/5"
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                      style={{ background: p.gradient }}
                    >
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl">{p.emoji}</span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="text-[10px] text-foreground/50">
                        {p.category}
                      </p>
                      <h4 className="text-sm font-bold text-white">
                        {p.name}
                      </h4>
                      <span
                        className="text-xs font-bold"
                        style={{ color: p.accent }}
                      >
                        {formatToman(p.price)}
                      </span>
                    </div>
                    <ArrowLeft className="h-4 w-4 text-foreground/30 transition-all group-hover:-translate-x-1 group-hover:text-pink-light" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-white/10 px-5 py-2.5">
          <p className="text-center text-[10px] text-foreground/40">
            برای بستن کلید{" "}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-foreground/70">
              Esc
            </kbd>{" "}
            را بزنید
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
