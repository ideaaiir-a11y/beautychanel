import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingNavigation } from "@/components/layout/floating-navigation";
import { SocialBar } from "@/components/layout/social-bar";
import { BackToTop } from "@/components/layout/back-to-top";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Newsletter } from "@/components/layout/newsletter";
import { AIAssistant } from "@/components/ai/ai-assistant";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartMiniWidget } from "@/components/cart/cart-mini-widget";
import { CheckoutModal } from "@/components/cart/checkout-modal";
import { WishlistDrawer } from "@/components/wishlist/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { SearchModal } from "@/components/product/search-modal";
import { CompareDrawer } from "@/components/product/compare-drawer";
import { CompareBar } from "@/components/product/compare-bar";
import { CompareHydrator } from "@/components/product/compare-hydrator";
import { OrderTrackingModal } from "@/components/product/order-tracking-modal";
import { LoginModal } from "@/components/auth/login-modal";
import { AccountDashboard } from "@/components/auth/account-dashboard";
import { WishlistHydrator } from "@/components/wishlist/wishlist-hydrator";
import { ProductDetailView } from "@/components/product/product-detail-view";
import { products, getProduct } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    return {
      title: "محصول یافت نشد | CHANEL BEAUTY",
    };
  }
  return {
    title: `${product.name} | CHANEL BEAUTY`,
    description: product.description,
    keywords: [product.name, product.category, "شنل", "آرایشی", "لوکس"],
    openGraph: {
      title: `${product.name} | CHANEL BEAUTY`,
      description: product.description,
      type: "website",
      locale: "fa_IR",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
      <Header />
      <main className="flex-1">
        <ProductDetailView product={product} />
        <Newsletter />
      </main>
      <Footer />

      {/* Floating overlays */}
      <FloatingNavigation />
      <SocialBar />
      <BackToTop />
      <AIAssistant />
      <MobileNav />
      <CompareBar />

      {/* Drawers & Modals (portals) */}
      <CartDrawer />
      <CheckoutModal />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <CompareDrawer />
      <CompareHydrator />
      <OrderTrackingModal />
      <LoginModal />
      <AccountDashboard />
      <WishlistHydrator />
    </div>
  );
}
