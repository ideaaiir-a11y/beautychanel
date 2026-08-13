"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Order = {
  id: string;
  date: string;
  total: number;
  status: "processing" | "shipped" | "delivered";
  items: { name: string; emoji: string; image?: string; price: number; quantity: number; accent: string }[];
  address: string;
};

type OrdersState = {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearOrders: () => void;
};

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((s) => ({ orders: [order, ...s.orders].slice(0, 20) })),
      clearOrders: () => set({ orders: [] }),
    }),
    { name: "chanel-orders" }
  )
);

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  points: number;
  tier: "silver" | "gold" | "platinum";
};

export type Address = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  full: string;
  city: string;
  postalCode: string;
  isDefault?: boolean;
};

type AccountState = {
  profile: UserProfile;
  addresses: Address[];
  isDashboardOpen: boolean;
  updateProfile: (p: Partial<UserProfile>) => void;
  addAddress: (a: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  setDashboardOpen: (open: boolean) => void;
};

export const useAccount = create<AccountState>()(
  persist(
    (set) => ({
      profile: {
        name: "کاربر مهمان",
        email: "guest@chanel-beauty.ir",
        phone: "",
        points: 2450,
        tier: "silver",
      },
      addresses: [
        {
          id: "addr1",
          label: "خانه",
          recipient: "کاربر CHANEL",
          phone: "09120000000",
          full: "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴",
          city: "تهران",
          postalCode: "1234567890",
          isDefault: true,
        },
      ],
      isDashboardOpen: false,
      updateProfile: (p) =>
        set((s) => ({ profile: { ...s.profile, ...p } })),
      addAddress: (a) =>
        set((s) => ({
          addresses: a.isDefault
            ? [
                ...s.addresses.map((x) => ({ ...x, isDefault: false })),
                a,
              ]
            : [...s.addresses, a],
        })),
      removeAddress: (id) =>
        set((s) => ({ addresses: s.addresses.filter((a) => a.id !== id) })),
      setDefaultAddress: (id) =>
        set((s) => ({
          addresses: s.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        })),
      setDashboardOpen: (open) => set({ isDashboardOpen: open }),
    }),
    {
      name: "chanel-account",
      partialize: (s) =>
        ({
          profile: s.profile,
          addresses: s.addresses,
        }) as AccountState,
    }
  )
);
