"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/data/products";

type CompareState = {
  items: Product[];
  isOpen: boolean;
  toggleItem: (product: Product) => void;
  removeItem: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
  setOpen: (open: boolean) => void;
  count: () => number;
};

const MAX_COMPARE = 4;

export const useCompare = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      toggleItem: (product) =>
        set((s) => {
          const exists = s.items.find((i) => i.id === product.id);
          if (exists) {
            return { items: s.items.filter((i) => i.id !== product.id) };
          }
          if (s.items.length >= MAX_COMPARE) return s;
          return { items: [...s.items, product] };
        }),
      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      has: (id) => !!get().items.find((i) => i.id === id),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      count: () => get().items.length,
    }),
    {
      name: "chanel-compare",
      partialize: (s) => ({ items: s.items }) as CompareState,
    }
  )
);

export const MAX_COMPARE_ITEMS = MAX_COMPARE;
