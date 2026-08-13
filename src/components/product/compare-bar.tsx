"use client";

import * as React from "react";
import { GitCompare, X, ArrowLeft } from "lucide-react";
import { useCompare } from "@/lib/compare-store";
import { cn } from "@/lib/utils";

export function CompareBar() {
  const { items, setOpen, removeItem, clear } = useCompare();

  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        "fixed bottom-20 left-1/2 z-40 w-[92%] max-w-2xl -translate-x-1/2 transition-all duration-300 lg:bottom-6"
      )}
    >
      <div
        className="relative flex items-center gap-3 overflow-hidden rounded-2xl p-3"
        style={{
          background: "rgba(13, 14, 27, 0.92)",
          backdropFilter: "blur(20px) saturate(160%)",
          WebkitBackdropFilter: "blur(20px) saturate(160%)",
          border: "1px solid rgba(185, 92, 255, 0.4)",
          boxShadow:
            "0 12px 40px rgba(0,0,0,0.5), 0 0 30px rgba(185, 92, 255, 0.25)",
        }}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple to-pink neon-purple">
          <GitCompare className="h-5 w-5 text-white" />
        </span>

        {/* Thumbnails */}
        <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto">
          {items.map((p) => (
            <div
              key={p.id}
              className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10"
              style={{ background: p.gradient }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-lg">{p.emoji}</span>
              )}
              <button
                onClick={() => removeItem(p.id)}
                aria-label="حذف"
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white"
              >
                <X className="h-2.5 w-2.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={clear}
            aria-label="پاک کردن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/60 transition-all hover:bg-red-500/15 hover:text-red-400"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            onClick={() => setOpen(true)}
            className="flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-l from-purple to-pink px-4 text-xs font-bold text-white transition-all hover:scale-105 hover:neon-purple"
          >
            مقایسه
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">
              {new Intl.NumberFormat("fa-IR").format(items.length)}
            </span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
