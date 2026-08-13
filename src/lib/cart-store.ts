"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  name: string;
  price: number; // in toman
  image?: string;
  emoji?: string;
  accent: string;
  category: string;
  quantity: number;
  variantLabel?: string; // e.g. selected size or shade
};

/** Items with the same id but different variants must stay separate in the cart. */
export const cartKey = (i: Pick<CartItem, "id" | "variantLabel">) =>
  `${i.id}::${i.variantLabel ?? ""}`;

type CartState = {
  items: CartItem[];
  savedItems: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  count: () => number;
  total: () => number;
  saveForLater: (id: string) => void;
  moveToCart: (id: string) => void;
  removeSaved: (id: string) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      savedItems: [],
      isOpen: false,
      addItem: (item) =>
        set((s) => {
          const key = cartKey(item);
          const existing = s.items.find((i) => cartKey(i) === key);
          if (existing) {
            return {
              items: s.items.map((i) =>
                cartKey(i) === key ? { ...i, quantity: i.quantity + 1 } : i
              ),
              isOpen: true,
            };
          }
          return { items: [...s.items, { ...item, quantity: 1 }], isOpen: true };
        }),
      removeItem: (key) =>
        set((s) => ({
          items: s.items.filter((i) => cartKey(i) !== key),
        })),
      increment: (key) =>
        set((s) => ({
          items: s.items.map((i) =>
            cartKey(i) === key ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),
      decrement: (key) =>
        set((s) => ({
          items: s.items
            .map((i) =>
              cartKey(i) === key ? { ...i, quantity: i.quantity - 1 } : i
            )
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      count: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
      total: () => get().items.reduce((acc, i) => acc + i.price * i.quantity, 0),
      saveForLater: (key) =>
        set((s) => {
          const item = s.items.find((i) => cartKey(i) === key);
          if (!item) return s;
          const savedKey = cartKey(item);
          return {
            items: s.items.filter((i) => cartKey(i) !== key),
            savedItems: [
              ...s.savedItems.filter((i) => cartKey(i) !== savedKey),
              item,
            ],
          };
        }),
      moveToCart: (key) =>
        set((s) => {
          const item = s.savedItems.find((i) => cartKey(i) === key);
          if (!item) return s;
          const existing = s.items.find((i) => cartKey(i) === cartKey(item));
          return {
            savedItems: s.savedItems.filter((i) => cartKey(i) !== key),
            items: existing
              ? s.items.map((i) =>
                  cartKey(i) === cartKey(item)
                    ? { ...i, quantity: i.quantity + item.quantity }
                    : i
                )
              : [...s.items, item],
          };
        }),
      removeSaved: (key) =>
        set((s) => ({
          savedItems: s.savedItems.filter((i) => cartKey(i) !== key),
        })),
    }),
    {
      name: "chanel-cart",
      partialize: (s) =>
        ({ items: s.items, savedItems: s.savedItems }) as CartState,
    }
  )
);
