import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingNavigation } from "@/components/layout/floating-navigation";
import { SocialBar } from "@/components/layout/social-bar";
import { BackToTop } from "@/components/layout/back-to-top";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Newsletter } from "@/components/layout/newsletter";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { TopBanner } from "@/components/layout/top-banner";
import { HeroSlider } from "@/components/hero/hero-slider";
import { CategorySection } from "@/components/categories/category-section";
import { FeaturedProducts } from "@/components/categories/featured-products";
import { PromoBanner } from "@/components/categories/promo-banner";
import { FlashDeal } from "@/components/categories/flash-deal";
import { Testimonials } from "@/components/categories/testimonials";
import { BrandStory } from "@/components/categories/brand-story";
import { InstagramGallery } from "@/components/categories/instagram-gallery";
import { RecentlyViewed } from "@/components/categories/recently-viewed";
import { LoyaltyRewards } from "@/components/categories/loyalty-rewards";
import { FaqSection } from "@/components/categories/faq-section";
import { GiftFinder } from "@/components/categories/gift-finder";
import { BundleDeals } from "@/components/categories/bundle-deals";
import { CustomBundle } from "@/components/categories/custom-bundle";
import { TrendingNow } from "@/components/categories/trending-now";
import { ReferralProgram } from "@/components/categories/referral-program";
import { StoreLocator } from "@/components/categories/store-locator";
import { StatsBar } from "@/components/categories/stats-bar";
import { TrustBar } from "@/components/trust/trust-bar";
import { BlogSection } from "@/components/blog/blog-section";
import { AIAssistant } from "@/components/ai/ai-assistant";
import { SocialProof } from "@/components/layout/social-proof";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartMiniWidget } from "@/components/cart/cart-mini-widget";
import { CheckoutModal } from "@/components/cart/checkout-modal";
import { WishlistDrawer } from "@/components/wishlist/wishlist-drawer";
import { WishlistHydrator } from "@/components/wishlist/wishlist-hydrator";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { SearchModal } from "@/components/product/search-modal";
import { CompareDrawer } from "@/components/product/compare-drawer";
import { CompareBar } from "@/components/product/compare-bar";
import { CompareHydrator } from "@/components/product/compare-hydrator";
import { OrderTrackingModal } from "@/components/product/order-tracking-modal";
import { LoginModal } from "@/components/auth/login-modal";
import { AccountDashboard } from "@/components/auth/account-dashboard";
import { Reveal } from "@/components/ui-custom/reveal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
      <ScrollProgress />
      <TopBanner />
      <Header />

      <main className="flex-1">
        <HeroSlider />
        <Reveal>
          <CategorySection />
        </Reveal>
        <Reveal delay={80}>
          <PromoBanner />
        </Reveal>
        <Reveal delay={120}>
          <FlashDeal />
        </Reveal>
        <Reveal delay={80}>
          <TrendingNow />
        </Reveal>
        <Reveal delay={80}>
          <FeaturedProducts />
        </Reveal>
        <Reveal delay={100}>
          <BundleDeals />
        </Reveal>
        <Reveal delay={80}>
          <CustomBundle />
        </Reveal>
        <RecentlyViewed />
        <Reveal delay={100}>
          <BrandStory />
        </Reveal>
        <Reveal delay={80}>
          <StatsBar />
        </Reveal>
        <Reveal delay={80}>
          <Testimonials />
        </Reveal>
        <Reveal delay={120}>
          <LoyaltyRewards />
        </Reveal>
        <Reveal delay={80}>
          <ReferralProgram />
        </Reveal>
        <Reveal delay={80}>
          <BlogSection />
        </Reveal>
        <Reveal delay={100}>
          <InstagramGallery />
        </Reveal>
        <Reveal delay={80}>
          <GiftFinder />
        </Reveal>
        <Reveal delay={80}>
          <StoreLocator />
        </Reveal>
        <Reveal delay={80}>
          <FaqSection />
        </Reveal>
        <Reveal delay={120}>
          <Newsletter />
        </Reveal>
        <Reveal>
          <TrustBar />
        </Reveal>
      </main>

      <Footer />

      {/* Floating overlays */}
      <FloatingNavigation />
      <SocialBar />
      <BackToTop />
      <AIAssistant />
      <MobileNav />
      <CompareBar />
      <SocialProof />
      <CartMiniWidget />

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
