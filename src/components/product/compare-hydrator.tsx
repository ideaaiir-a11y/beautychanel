"use client";

import * as React from "react";
import { useCompare } from "@/lib/compare-store";
import { products } from "@/data/products";
import { useToast } from "@/hooks/use-toast";

/**
 * Reads `?compare=p1,p2,...` from the URL on mount and hydrates the compare
 * store with any matching products. Shows a toast when products are imported.
 */
export function CompareHydrator() {
  const { toggleItem } = useCompare();
  const { toast } = useToast();
  const done = React.useRef(false);

  React.useEffect(() => {
    if (done.current) return;
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const compareParam = params.get("compare");
    done.current = true;
    if (!compareParam) return;

    const ids = compareParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return;

    let added = 0;
    ids.forEach((id) => {
      const product = products.find((p) => p.id === id);
      if (product) {
        toggleItem(product);
        added++;
      }
    });

    // Clean the URL
    const url = new URL(window.location.href);
    url.searchParams.delete("compare");
    window.history.replaceState({}, "", url.toString());

    if (added > 0) {
      toast({
        title: "لیست مقایسه وارد شد! ⚖️",
        description: `${new Intl.NumberFormat("fa-IR").format(
          added
        )} محصول از لینک اشتراکی به لیست مقایسه اضافه شد.`,
      });
    }
  }, [toggleItem, toast]);

  return null;
}
