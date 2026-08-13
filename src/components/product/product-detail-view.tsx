"use client";

import * as React from "react";
import Link from "next/link";
import {
  Star,
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  Shield,
  Truck,
  RefreshCw,
  Check,
  Home,
} from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { useWishlist } from "@/lib/wishlist-store";
import { formatToman } from "@/lib/format";
import { useRecentlyViewed } from "@/components/categories/recently-viewed";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductRecommendations } from "@/components/product/product-recommendations";
import { VariantSelector } from "@/components/product/variant-selector";
import { ShareButton } from "@/components/product/share-button";
import { BackInStockButton } from "@/components/product/back-in-stock";
import { PriceAlertButton } from "@/components/product/price-alert-button";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

export function ProductDetailView({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);
  const { toggleItem, has } = useWishlist();
  const [qty, setQty] = React.useState(1);
  const [selectedSizeIdx, setSelectedSizeIdx] = React.useState(0);
  const [selectedShadeIdx, setSelectedShadeIdx] = React.useState(0);

  // Track recently viewed on mount
  const { track } = useRecentlyViewed();
  React.useEffect(() => {
    track(product.id);
  }, [product.id, track]);

  const liked = has(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const selectedSize = product.sizes?.[selectedSizeIdx];
  const effectivePrice = selectedSize?.price ?? product.price;
  const effectiveOldPrice = selectedSize?.price ? undefined : product.oldPrice;
  const selectedShade =
    product.shades && product.shades.length > 0
      ? product.shades[selectedShadeIdx]
      : undefined;

  // Human-readable variant label, e.g. "۱۰۰ میلی‌لیتر · نقره‌ای"
  const variantLabel = [selectedSize?.label, selectedShade?.name]
    .filter(Boolean)
    .join(" · ");

  const addToCart = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: effectivePrice,
        image: product.image,
        emoji: product.emoji,
        accent: product.accent,
        category: product.category,
        variantLabel: variantLabel || undefined,
      });
    }
  };

  const addToWishlist = () =>
    toggleItem({
      id: product.id,
      name: product.name,
      price: effectivePrice,
      image: product.image,
      emoji: product.emoji,
      accent: product.accent,
      category: product.category,
      variantLabel: variantLabel || undefined,
    });

  return (
    <div className="mx-auto w-[92%] max-w-[1440px] py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-foreground/55"
      >
        <Link
          href="/"
          className="flex items-center gap-1 transition-colors hover:text-pink-light"
        >
          <Home className="h-3.5 w-3.5" />
          خانه
        </Link>
        <span className="text-foreground/30">/</span>
        <span className="text-foreground/70">{product.category}</span>
        <span className="text-foreground/30">/</span>
        <span className="font-medium text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Image side */}
        <div
          className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[28px] p-6 sm:min-h-[520px]"
          style={{ background: product.gradient }}
        >
          <div
            className="pointer-events-none absolute -top-12 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-60 blur-3xl"
            style={{ background: product.accent }}
          />
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="relative z-10 h-64 w-64 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)] sm:h-80 sm:w-80"
            />
          ) : (
            <span className="relative z-10 text-[10rem] drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              {product.emoji}
            </span>
          )}
          {product.tag && (
            <span
              className="absolute right-4 top-4 z-20 rounded-full px-3 py-1 text-xs font-bold text-white backdrop-blur-md"
              style={{
                background: `${product.accent}dd`,
                boxShadow: `0 0 20px ${product.accent}88`,
              }}
            >
              {product.tag}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute bottom-4 right-4 z-20 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-pink-500 text-white neon-pink">
              <span className="text-[10px] font-bold leading-none">تخفیف</span>
              <span className="text-base font-bold leading-none">
                {new Intl.NumberFormat("fa-IR").format(discount)}٪
              </span>
            </span>
          )}
        </div>

        {/* Info side */}
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-medium text-foreground/50">
              {product.category}
            </p>
            <h1
              className="mt-1 text-3xl font-bold text-white"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={cn(
                      "h-4 w-4",
                      s <= Math.round(product.rating)
                        ? "fill-[#ffd85c] text-[#ffd85c]"
                        : "text-foreground/30"
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-foreground/60">
                {new Intl.NumberFormat("fa-IR").format(product.rating)} (
                {new Intl.NumberFormat("fa-IR").format(product.reviews)} نظر)
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-foreground/75">
            {product.description}
          </p>

          {/* Volume */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-xs text-foreground/50">حجم:</span>
            <span className="text-sm font-medium text-white">
              {product.volume}
            </span>
          </div>

          {/* Shades selector */}
          {product.shades && product.shades.length > 0 && (
            <VariantSelector
              product={product}
              type="shades"
              selectedIdx={selectedShadeIdx}
              onSelect={setSelectedShadeIdx}
            />
          )}

          {/* Sizes selector */}
          {product.sizes && product.sizes.length > 0 && (
            <VariantSelector
              product={product}
              type="sizes"
              selectedIdx={selectedSizeIdx}
              onSelect={setSelectedSizeIdx}
            />
          )}

          {/* Features */}
          <ul className="space-y-1.5">
            {product.features.map((f, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-xs text-foreground/75"
              >
                <Check
                  className="h-3.5 w-3.5"
                  style={{ color: product.accent }}
                />
                {f}
              </li>
            ))}
          </ul>

          {/* Price */}
          <div className="flex items-end gap-3">
            {effectiveOldPrice && (
              <span className="text-sm text-foreground/40 line-through">
                {formatToman(product.oldPrice!)}
              </span>
            )}
            <span
              className="text-3xl font-bold"
              style={{ color: product.accent }}
            >
              {formatToman(effectivePrice)}
            </span>
          </div>

          {/* Quantity + Add to cart */}
          <div className="mt-2 flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="کاهش تعداد"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[2rem] text-center text-sm font-bold text-white">
                {new Intl.NumberFormat("fa-IR").format(qty)}
              </span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="افزایش تعداد"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-pink hover:neon-pink"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {product.soldOut ? (
              <div className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 text-sm font-bold text-red-400">
                ناموجود
              </div>
            ) : (
              <button
                onClick={addToCart}
                className="btn-pink-gradient flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold"
              >
                <ShoppingBag className="h-4 w-4" />
                افزودن به سبد
              </button>
            )}

            <button
              onClick={addToWishlist}
              aria-label="افزودن به علاقه‌مندی"
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full border transition-all",
                liked
                  ? "border-pink/50 bg-pink/20 text-pink neon-pink"
                  : "border-white/10 bg-white/5 text-foreground/70 hover:bg-white/10 hover:text-pink-light"
              )}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
            </button>

            <ShareButton
              productName={product.name}
              productId={product.id}
              accent={product.accent}
            />
          </div>

          {/* Back in stock notification (for sold-out products) */}
          {product.soldOut && (
            <div className="mt-3">
              <BackInStockButton
                productId={product.id}
                productName={product.name}
              />
            </div>
          )}

          {/* Price alert (for available products) */}
          {!product.soldOut && (
            <div className="mt-3 flex items-center justify-between">
              <PriceAlertButton
                productId={product.id}
                productName={product.name}
                currentPrice={effectivePrice}
                accent={product.accent}
              />
            </div>
          )}

          {/* Trust mini */}
          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-[10px] text-foreground/55">
            <span className="flex flex-col items-center gap-1">
              <Shield className="h-4 w-4 text-pink-light" />
              اصالت تضمینی
            </span>
            <span className="flex flex-col items-center gap-1">
              <Truck className="h-4 w-4 text-pink-light" />
              ارسال سریع
            </span>
            <span className="flex flex-col items-center gap-1">
              <RefreshCw className="h-4 w-4 text-pink-light" />
              بازگشت ۷ روزه
            </span>
          </div>
        </div>
      </div>

      {/* Reviews (full width on its own row) */}
      <div className="mt-8">
        <ProductReviews productId={product.id} accent={product.accent} />
      </div>

      {/* Recommendations */}
      <ProductRecommendations currentProduct={product} />
    </div>
  );
}
