"use client";

import * as React from "react";
import { useWishlist } from "@/lib/wishlist-store";
import { products } from "@/data/products";
import { useToast } from "@/hooks/use-toast";

/**
 * Reads `?wishlist=p1,p2,...` from the URL on mount and hydrates the wishlist
 * store with any matching products. Shows a toast when products are imported.
 */
export function WishlistHydrator() {
  const { toggleItem, has } = useWishlist();
  const { toast } = useToast();
  const done = React.useRef(false);

  React.useEffect(() => {
    if (done.current) return;
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const wishlistParam = params.get("wishlist");
    done.current = true;
    if (!wishlistParam) return;

    const ids = wishlistParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return;

    let added = 0;
    ids.forEach((id) => {
      const product = products.find((p) => p.id === id);
      if (product && !has(product.id)) {
        toggleItem({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          emoji: product.emoji,
          accent: product.accent,
          category: product.category,
        });
        added++;
      }
    });

    // Clean the URL
    const url = new URL(window.location.href);
    url.searchParams.delete("wishlist");
    window.history.replaceState({}, "", url.toString());

    if (added > 0) {
      toast({
        title: "لیست علاقه‌مندی وارد شد! 💕",
        description: `${new Intl.NumberFormat("fa-IR").format(
          added
        )} محصول از لینک اشتراکی به علاقه‌مندی‌های شما اضافه شد.`,
      });
    }
  }, [has, toggleItem, toast]);

  return null;
}
