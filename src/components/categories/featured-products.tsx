"use client";

import * as React from "react";
import {
  Heart,
  ShoppingBag,
  Star,
  Eye,
  ChevronLeft,
  SlidersHorizontal,
  GitCompare,
  Truck,
} from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { useCompare, MAX_COMPARE_ITEMS } from "@/lib/compare-store";
import { useUI } from "@/lib/ui-store";
import { useToast } from "@/hooks/use-toast";
import { formatToman } from "@/lib/format";
import { getEstimatedDelivery } from "@/lib/delivery";
import { cn } from "@/lib/utils";
import Link from "next/link";

const FILTERS = [
  { id: "all", label: "همه" },
  { id: "perfume", label: "عطر و ادکلن" },
  { id: "lipstick", label: "آرایش لب" },
  { id: "face", label: "آرایش صورت" },
  { id: "skincare", label: "مراقبت پوست" },
  { id: "eye", label: "آرایش چشم" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];
type SortId = "popular" | "price-asc" | "price-desc" | "rating";

const SORTS: { id: SortId; label: string }[] = [
  { id: "popular", label: "محبوب‌ترین" },
  { id: "price-asc", label: "ارزان‌ترین" },
  { id: "price-desc", label: "گران‌ترین" },
  { id: "rating", label: "بیشترین امتیاز" },
];

export function FeaturedProducts() {
  const [filter, setFilter] = React.useState<FilterId>("all");
  const [sort, setSort] = React.useState<SortId>("popular");
  const [showAll, setShowAll] = React.useState(false);

  const filtered = React.useMemo(() => {
    let list =
      filter === "all"
        ? [...products]
        : products.filter((p) => p.categoryId === filter);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => b.reviews - a.reviews);
    }
    return showAll ? list : list.slice(0, 8);
  }, [filter, sort, showAll]);

  return (
    <section
      id="products"
      className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16"
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="mb-2 inline-block rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
            منتخب فروشگاه
          </span>
          <h2
            className="text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            محصولات ویژه
          </h2>
          <p className="mt-1 text-sm text-foreground/60">
            انتخابی از بهترین محصولات با تخفیف ویژه
          </p>
        </div>
      </div>

      {/* Filter + Sort controls */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        {/* Filter chips */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFilter(f.id);
                setShowAll(false);
              }}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                filter === f.id
                  ? "bg-gradient-to-l from-pink to-purple text-white neon-pink"
                  : "border border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10 hover:text-white"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <div className="relative shrink-0">
          <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/50" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortId)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-white/10 bg-white/5 pr-8 pl-4 text-xs font-medium text-foreground/80 backdrop-blur-md transition-all hover:bg-white/10 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id} className="bg-[#0D0E1B] text-white">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-sm font-bold text-white">
            محصولی در این دسته یافت نشد
          </p>
          <button
            onClick={() => setFilter("all")}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
          >
            مشاهده همه محصولات
          </button>
        </div>
      )}

      {/* Show more */}
      {!showAll && filtered.length === 8 && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowAll(true)}
            className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
          >
            مشاهده همه محصولات
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </button>
        </div>
      )}
    </section>
  );
}

function ProductCard({
  product,
}: {
  product: (typeof products)[number];
}) {
  const [imgError, setImgError] = React.useState(false);
  const addItem = useCart((s) => s.addItem);
  const { toggleItem, has } = useWishlist();
  const { toggleItem: toggleCompare, has: hasCompare, items: compareItems, setOpen: setCompareOpen } = useCompare();
  const openQuickView = useUI((s) => s.openQuickView);
  const { toast } = useToast();
  const liked = has(product.id);
  const inCompare = hasCompare(product.id);
  const delivery = React.useMemo(() => getEstimatedDelivery(), []);

  const handleAddToCart = () => {
    if (product.soldOut) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      emoji: product.emoji,
      accent: product.accent,
      category: product.category,
    });
    toast({
      title: "به سبد اضافه شد ✓",
      description: product.name,
    });
  };

  const handleWishlist = () => {
    const wasLiked = liked;
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      emoji: product.emoji,
      accent: product.accent,
      category: product.category,
    });
    toast({
      title: wasLiked ? "از علاقه‌مندی حذف شد" : "به علاقه‌مندی اضافه شد ♥",
      description: product.name,
    });
  };

  const handleCompare = () => {
    if (compareItems.length >= MAX_COMPARE_ITEMS && !inCompare) {
      toast({
        title: `حداکثر ${new Intl.NumberFormat("fa-IR").format(MAX_COMPARE_ITEMS)} محصول`,
        description: "ابتدا یک محصول را از لیست مقایسه حذف کنید.",
        variant: "destructive",
      });
      return;
    }
    toggleCompare(product);
    toast({
      title: inCompare ? "از مقایسه حذف شد" : "به مقایسه اضافه شد ⚖",
      description: product.name,
    });
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative block overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${product.accent}33`;
        e.currentTarget.style.borderColor = `${product.accent}66`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
      }}
    >
      {/* Image area */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden sm:h-52"
        style={{ background: product.gradient }}
      >
        <div
          className="absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-50 blur-2xl"
          style={{ background: product.accent }}
        />
        {product.tag && !product.soldOut && (
          <span
            className="absolute right-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md"
            style={{
              background: `${product.accent}cc`,
              boxShadow: `0 0 16px ${product.accent}88`,
            }}
          >
            {product.tag}
          </span>
        )}
        {product.soldOut && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-red-500/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
            ناموجود
          </span>
        )}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleWishlist();
            }}
            aria-label="افزودن به علاقه‌مندی"
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all",
              liked
                ? "border-pink/50 bg-pink/20 text-pink neon-pink"
                : "border-white/20 bg-white/10 text-white/80 hover:bg-white/20"
            )}
          >
            <Heart className={cn("h-4 w-4", liked && "fill-current")} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCompare();
            }}
            aria-label="افزودن به مقایسه"
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all",
              inCompare
                ? "border-purple/50 bg-purple/20 text-purple neon-purple"
                : "border-white/20 bg-white/10 text-white/80 hover:bg-white/20"
            )}
          >
            <GitCompare className={cn("h-4 w-4", inCompare && "scale-110")} />
          </button>
        </div>

        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="relative z-[1] h-32 w-32 object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110 sm:h-40 sm:w-40"
          />
        ) : (
          <span className="relative z-[1] text-7xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110 sm:text-8xl">
            {product.emoji}
          </span>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent p-3 transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-all hover:bg-white/25"
          >
            <Eye className="h-3.5 w-3.5" />
            مشاهده سریع
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[11px] font-medium text-foreground/50">
          {product.category}
        </p>
        <h3 className="mt-1 cursor-pointer text-sm font-bold text-white transition-colors hover:text-pink-light sm:text-base">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "h-3 w-3",
                  s <= Math.round(product.rating)
                    ? "fill-[#ffd85c] text-[#ffd85c]"
                    : "text-foreground/30"
                )}
              />
            ))}
          </div>
          <span className="text-[11px] text-foreground/50">
            {new Intl.NumberFormat("fa-IR").format(product.rating)} (
            {new Intl.NumberFormat("fa-IR").format(product.reviews)})
          </span>
        </div>

        {/* Price + cart */}
        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-[11px] text-foreground/40 line-through">
                {formatToman(product.oldPrice)}
              </span>
            )}
            <span
              className="text-sm font-bold sm:text-base"
              style={{ color: product.accent }}
            >
              {formatToman(product.price)}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.soldOut}
            aria-label="افزودن به سبد"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full text-white transition-all",
              product.soldOut
                ? "cursor-not-allowed bg-white/5 text-foreground/30"
                : "bg-gradient-to-br from-pink to-purple hover:scale-110 hover:neon-pink"
            )}
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>

        {/* Estimated delivery */}
        <div className="mt-2 flex items-center gap-1.5 border-t border-white/8 pt-2 text-[10px] text-foreground/55">
          <Truck className="h-3 w-3 text-pink-light" />
          <span>ارسال: {delivery}</span>
        </div>
      </div>
    </Link>
  );
}
