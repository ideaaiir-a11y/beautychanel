export type CategoryAccent = "pink" | "cyan" | "yellow" | "gold" | "purple";

export type Category = {
  id: string;
  title: string;
  description: string;
  accent: CategoryAccent;
  emoji: string;
  image?: string;
  productCount: string;
};

export const categories: Category[] = [
  {
    id: "perfume",
    title: "عطر و ادکلن",
    description: "مجموعه‌ای از بهترین‌ها",
    accent: "pink",
    emoji: "🌸",
    image: "/images/products/31RGYgsF0oL._SY300_SX300_QL70_FMwebp_.webp",
    productCount: "۴۸ محصول",
  },
  {
    id: "lipstick",
    title: "آرایش لب",
    description: "رژ لب‌های خاص و جذاب",
    accent: "cyan",
    emoji: "💄",
    image: "/images/products/612rSz+NulL._AC_SY300_SX300_QL70_ML2_.jpg",
    productCount: "۳۶ محصول",
  },
  {
    id: "face",
    title: "آرایش صورت",
    description: "زیبایی در هر جزئیات",
    accent: "yellow",
    emoji: "✨",
    image: "/images/products/0017251_-150-.jpeg",
    productCount: "۵۲ محصول",
  },
  {
    id: "skincare",
    title: "مراقبت از پوست",
    description: "پوستی سالم و درخشان",
    accent: "gold",
    emoji: "💧",
    image: "/images/products/41SGorlf4yL._SY300_SX300_QL70_FMwebp_.webp",
    productCount: "۶۴ محصول",
  },
  {
    id: "eye",
    title: "آرایش چشم",
    description: "نگاهی گیرا و ماندگار",
    accent: "purple",
    emoji: "👁️",
    image: "/images/products/0093595_0.webp",
    productCount: "۲۹ محصول",
  },
];

export const accentMap: Record<
  CategoryAccent,
  {
    color: string;
    glow: string;
    gradient: string;
    border: string;
    shadow: string;
    text: string;
    bg: string;
  }
> = {
  pink: {
    color: "#ff4f87",
    glow: "rgba(255, 79, 135, 0.5)",
    gradient: "linear-gradient(135deg, #ff4f87 0%, #ff9fbd 100%)",
    border: "rgba(255, 79, 135, 0.4)",
    shadow:
      "0 0 30px rgba(255, 79, 135, 0.35), 0 0 60px rgba(255, 79, 135, 0.18)",
    text: "#ff9fbd",
    bg: "rgba(255, 79, 135, 0.12)",
  },
  cyan: {
    color: "#00e5ff",
    glow: "rgba(0, 229, 255, 0.5)",
    gradient: "linear-gradient(135deg, #00e5ff 0%, #00cfff 100%)",
    border: "rgba(0, 229, 255, 0.4)",
    shadow:
      "0 0 30px rgba(0, 229, 255, 0.35), 0 0 60px rgba(0, 229, 255, 0.18)",
    text: "#7df0ff",
    bg: "rgba(0, 229, 255, 0.12)",
  },
  yellow: {
    color: "#fff06a",
    glow: "rgba(255, 240, 106, 0.5)",
    gradient: "linear-gradient(135deg, #fff06a 0%, #ffd85c 100%)",
    border: "rgba(255, 240, 106, 0.4)",
    shadow:
      "0 0 30px rgba(255, 240, 106, 0.35), 0 0 60px rgba(255, 240, 106, 0.18)",
    text: "#fff5a0",
    bg: "rgba(255, 240, 106, 0.12)",
  },
  gold: {
    color: "#ffd85c",
    glow: "rgba(255, 216, 92, 0.5)",
    gradient: "linear-gradient(135deg, #ffd85c 0%, #ff9fbd 100%)",
    border: "rgba(255, 216, 92, 0.4)",
    shadow:
      "0 0 30px rgba(255, 216, 92, 0.35), 0 0 60px rgba(255, 216, 92, 0.18)",
    text: "#ffe89a",
    bg: "rgba(255, 216, 92, 0.12)",
  },
  purple: {
    color: "#b95cff",
    glow: "rgba(185, 92, 255, 0.5)",
    gradient: "linear-gradient(135deg, #b95cff 0%, #ff9fbd 100%)",
    border: "rgba(185, 92, 255, 0.4)",
    shadow:
      "0 0 30px rgba(185, 92, 255, 0.35), 0 0 60px rgba(185, 92, 255, 0.18)",
    text: "#d49cff",
    bg: "rgba(185, 92, 255, 0.12)",
  },
};
