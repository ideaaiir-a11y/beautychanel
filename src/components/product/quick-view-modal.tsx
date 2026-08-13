"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { ProductDetailView } from "@/components/product/product-detail-view";
import { cn } from "@/lib/utils";

export function QuickViewModal() {
  const { quickViewProduct: product, isQuickViewOpen: open, closeQuickView: onClose } =
    useUI();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted || !product) return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[80] flex items-center justify-center p-4 transition-all duration-300",
        open ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className={cn(
          "relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] transition-all duration-300",
          open ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.96)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 50px ${product.accent}33`,
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition-all hover:bg-white/15"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="max-h-[88vh] overflow-y-auto rounded-[28px]">
          <ProductDetailView product={product} />

          <div className="flex justify-center pb-6">
            <a
              href={`/products/${product.id}`}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-bold text-foreground/80 transition-all hover:border-pink/40 hover:text-pink-light"
            >
              مشاهده صفحه کامل محصول
              <span className="text-base leading-none">←</span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
