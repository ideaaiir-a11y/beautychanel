"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  emoji?: string;
  accent: string;
  category: string;
  variantLabel?: string; // e.g. selected size or shade
};

/** Items with the same id but different variants must stay separate in the wishlist. */
export const wishlistKey = (i: Pick<WishlistItem, "id" | "variantLabel">) =>
  `${i.id}::${i.variantLabel ?? ""}`;

type WishlistState = {
  items: WishlistItem[];
  isOpen: boolean;
  toggleItem: (item: WishlistItem) => void;
  removeItem: (key: string) => void;
  has: (id: string) => boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  count: () => number;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      toggleItem: (item) =>
        set((s) => {
          const key = wishlistKey(item);
          const exists = s.items.find((i) => wishlistKey(i) === key);
          if (exists) {
            return { items: s.items.filter((i) => wishlistKey(i) !== key) };
          }
          return { items: [...s.items, item] };
        }),
      removeItem: (key) =>
        set((s) => ({ items: s.items.filter((i) => wishlistKey(i) !== key) })),
      has: (id) => !!get().items.find((i) => i.id === id),
      setOpen: (open) => set({ isOpen: open }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      count: () => get().items.length,
    }),
    {
      name: "chanel-wishlist",
      partialize: (s) => ({ items: s.items }) as WishlistState,
    }
  )
);
