export type HeroSlide = {
  id: string;
  badge: string;
  badgeText: string;
  title: string;
  highlight: string;
  subtitle: string;
  cta: string;
  accentGradient: string;
  products: string[];
};

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "زیبایی واقعی",
    badgeText: "از درون شما می‌درخشد",
    title: "زیبایی،",
    highlight: "امضای شماست",
    subtitle: "محصولات آرایشی اورجینال شنل با اصالت تضمینی",
    cta: "مشاهده محصولات",
    accentGradient:
      "linear-gradient(135deg, #ffe4e6 0%, #fbcfe8 35%, #f5d0e6 70%, #fde2f3 100%)",
    products: ["Perfume", "Lipstick", "Foundation", "Cream", "Brush"],
  },
  {
    id: "slide-2",
    badge: "کلکسیون پاییز",
    badgeText: "رنگ‌های فصل جدید",
    title: "رنگ‌های",
    highlight: "زندگی را تجربه کنید",
    subtitle: "مجموعه محدود آرایشی شنل با الهام از طبیعت",
    cta: "خرید کلکسیون",
    accentGradient:
      "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 35%, #ddd6fe 70%, #fae8ff 100%)",
    products: ["Eyeshadow", "Mascara", "Blush", "Highlighter", "Perfume"],
  },
  {
    id: "slide-3",
    badge: "مراقبت ویژه",
    badgeText: "پوستی شفاف و جوان",
    title: "درخشش",
    highlight: "همیشگی پوست شما",
    subtitle: "محصولات مراقبت از پوست با فرمولاسیون پیشرفته",
    cta: "مشاهده محصولات مراقبتی",
    accentGradient:
      "linear-gradient(135deg, #fef3c7 0%, #fde68a 35%, #fbcfe8 70%, #fce7f3 100%)",
    products: ["Serum", "Cream", "Cleanser", "Mask", "Toner"],
  },
];
