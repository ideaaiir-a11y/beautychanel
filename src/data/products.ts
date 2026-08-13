export type Product = {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  emoji: string;
  image?: string;
  accent: string;
  tag?: string;
  gradient: string;
  description: string;
  volume: string;
  features: string[];
  shades?: { name: string; color: string }[];
  sizes?: { label: string; price?: number }[];
  soldOut?: boolean;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "عطر Coco Mademoiselle",
    category: "عطر و ادکلن",
    categoryId: "perfume",
    price: 8900000,
    oldPrice: 9500000,
    rating: 4.9,
    reviews: 248,
    emoji: "🌸",
    image: "/images/products/31RGYgsF0oL._SY300_SX300_QL70_FMwebp_.webp",
    accent: "#ff4f87",
    tag: "پرفروش",
    gradient: "linear-gradient(135deg, #ff4f8722 0%, #ff9fbd22 100%)",
    description:
      "عطری جسور و اغواکننده با ترکیبی از نتهای مرکباتی، گل رز و وانیل. نماد واقعی زنانگی و قدرت درون.",
    volume: "۱۰۰ میلی‌لیتر — ادو پارفان",
    features: ["ماندگاری ۸+ ساعت", "مناسب روز و شب", "رایحه گرم و شیرین"],
    sizes: [
      { label: "۵۰ میلی‌لیتر", price: 5900000 },
      { label: "۱۰۰ میلی‌لیتر", price: 8900000 },
      { label: "۲۰۰ میلی‌لیتر", price: 14900000 },
    ],
  },
  {
    id: "p2",
    name: "رژ لب Rouge Allure",
    category: "آرایش لب",
    categoryId: "lipstick",
    price: 2400000,
    rating: 4.8,
    reviews: 156,
    emoji: "💄",
    image: "/images/products/612rSz+NulL._AC_SY300_SX300_QL70_ML2_.jpg",
    accent: "#00e5ff",
    tag: "جدید",
    gradient: "linear-gradient(135deg, #00e5ff22 0%, #00cfff22 100%)",
    description:
      "رژ لب مات ماندگار با رنگی عمیق و درخشان. فرمولاسیون مرطوبکننده با ویتامین E برای لب‌های نرم و خوش‌رنگ.",
    volume: "۳.۵ گرم — مات ماندگار",
    features: ["ماندگاری ۱۲ ساعت", "بدون خشک کردن لب", "رنگ پوشش بالا"],
    shades: [
      { name: "قرمز کلاسیک", color: "#c0203a" },
      { name: "صورتی عاشقانه", color: "#ff5c8a" },
      { name: "برهنه", color: "#c97b6a" },
      { name: "بوردو", color: "#7a1f2e" },
      { name: "مرجانی", color: "#ff6b4a" },
    ],
  },
  {
    id: "p3",
    name: "کرم Le Lift Crème",
    category: "مراقبت پوست",
    categoryId: "skincare",
    price: 4800000,
    oldPrice: 5200000,
    rating: 4.9,
    reviews: 312,
    emoji: "💧",
    image: "/images/products/41SGorlf4yL._SY300_SX300_QL70_FMwebp_.webp",
    accent: "#ffd85c",
    tag: "ویژه",
    gradient: "linear-gradient(135deg, #ffd85c22 0%, #ff9fbd22 100%)",
    description:
      "کرم جوانساز با فناوری پروتئین پیاز درخت صبر زرد. سفتکننده، بازساز و آبرسان عمقی برای پوست بالغ.",
    volume: "۵۰ میلی‌لیتر — کرم شب",
    features: ["کاهش چین و چروک", "سفتسازی پوست", "آبرسانی عمیق ۲۴ ساعته"],
  },
  {
    id: "p4",
    name: "پالت Les 4 Ombres",
    category: "آرایش چشم",
    categoryId: "eye",
    price: 3600000,
    rating: 4.7,
    reviews: 89,
    emoji: "👁️",
    image: "/images/products/0093595_0.webp",
    accent: "#b95cff",
    gradient: "linear-gradient(135deg, #b95cff22 0%, #ff9fbd22 100%)",
    description:
      "پالت سایه چشم چهاررنگ با ترکیبی هماهنگ از رنگهای مات و شیمر. رنگدهی فوقالعاده با بافت مخملی.",
    volume: "۴ رنگ — سایه چشم",
    features: ["رنگدهی شدید", "قابل ترکیب آسان", "ماندگاری بالا"],
  },
  {
    id: "p5",
    name: "سرم Hydra Beauty",
    category: "مراقبت پوست",
    categoryId: "skincare",
    price: 5200000,
    rating: 4.9,
    reviews: 198,
    emoji: "✨",
    image: "/images/products/121836772.webp",
    accent: "#00e5ff",
    tag: "محبوب",
    gradient: "linear-gradient(135deg, #00e5ff22 0%, #ffd85c22 100%)",
    description:
      "سرم آبرسان قدرتمند با اسید هیالورونیک و عصاره گل کاملیا. پوستی شفاف، آبرسانی شده و جوان.",
    volume: "۳۰ میلی‌لیتر — سرم آبرسان",
    features: ["آبرسانی ۷۲ ساعته", "درخشندگی فوری", "مناسب همه پوستها"],
  },
  {
    id: "p6",
    name: "فاندیشن Le Teint",
    category: "آرایش صورت",
    categoryId: "face",
    price: 4100000,
    rating: 4.8,
    reviews: 167,
    emoji: "🎨",
    image: "/images/products/0017251_-150-.jpeg",
    accent: "#fff06a",
    tag: "جدید",
    gradient: "linear-gradient(135deg, #fff06a22 0%, #ff4f8722 100%)",
    description:
      "فاندیشن دومنظوره با پوشانندگی متوسط و ماندگاری ۲۴ ساعته. پوستی یکدست، طبیعی و درخشان.",
    volume: "۳۰ میلی‌لیتر — فاندیشن مایع",
    features: ["ماندگاری ۲۴ ساعت", "پوشانندگی قابل تنظیم", "بدون حس سنگینی"],
  },
  {
    id: "p7",
    name: "ست براش آرایشی",
    category: "ابزار آرایشی",
    categoryId: "tools",
    price: 1850000,
    oldPrice: 2200000,
    rating: 4.7,
    reviews: 134,
    emoji: "🖌️",
    image: "/images/products/1762625.webp",
    accent: "#ff4f87",
    tag: "تخفیف",
    gradient: "linear-gradient(135deg, #ff4f8722 0%, #b95cff22 100%)",
    description:
      "ست کامل براش آرایشی ۷ تکه با دسته چوبی و موی مصنوعی نرم. مناسب تمام نوع آرایش.",
    volume: "۷ عدد — ست براش",
    features: ["مو نرم و ضدحساسیت", "دسته چوبی لوکس", "شستشوی آسان"],
  },
  {
    id: "p8",
    name: "کرم پودر Vitalumière",
    category: "آرایش صورت",
    categoryId: "face",
    price: 3300000,
    rating: 4.6,
    reviews: 92,
    emoji: "💫",
    image: "/images/products/280x280.webp",
    accent: "#ffd85c",
    gradient: "linear-gradient(135deg, #ffd85c22 0%, #ff9fbd22 100%)",
    description:
      "کرم پودر فشرده با آینه، برای پوستی یکدست و مات. دارای SPF ۱۵ برای محافظت در برابر آفتاب.",
    volume: "۱۰ گرم — کرم پودر فشرده",
    features: ["SPF ۱۵", "پوشش متوسط", "بدون حس چربی"],
    soldOut: true,
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
