"use client";

import { create } from "zustand";
import type { Product } from "@/data/products";

type UIState = {
  quickViewProduct: Product | null;
  isQuickViewOpen: boolean;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  isLoginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  isMobileNavOpen: boolean;
  openMobileNav: () => void;
  closeMobileNav: () => void;

  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;

  isDashboardOpen: boolean;
  openDashboard: () => void;
  closeDashboard: () => void;

  isAssistantOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
};

export const useUI = create<UIState>((set) => ({
  quickViewProduct: null,
  isQuickViewOpen: false,
  openQuickView: (product) =>
    set({ quickViewProduct: product, isQuickViewOpen: true }),
  closeQuickView: () => set({ isQuickViewOpen: false }),

  isLoginOpen: false,
  openLogin: () => set({ isLoginOpen: true }),
  closeLogin: () => set({ isLoginOpen: false }),

  isSearchOpen: false,
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),

  isMobileNavOpen: false,
  openMobileNav: () => set({ isMobileNavOpen: true }),
  closeMobileNav: () => set({ isMobileNavOpen: false }),

  isCheckoutOpen: false,
  openCheckout: () => set({ isCheckoutOpen: true }),
  closeCheckout: () => set({ isCheckoutOpen: false }),

  isDashboardOpen: false,
  openDashboard: () => set({ isDashboardOpen: true }),
  closeDashboard: () => set({ isDashboardOpen: false }),

  isAssistantOpen: false,
  openAssistant: () => set({ isAssistantOpen: true }),
  closeAssistant: () => set({ isAssistantOpen: false }),
}));
