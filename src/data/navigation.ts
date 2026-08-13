import {
  Home,
  Package,
  LayoutGrid,
  Newspaper,
  Bot,
  User,
  Info,
  Phone,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export const mainNav: NavItem[] = [
  { id: "home", label: "خانه", href: "#home", icon: Home },
  { id: "products", label: "محصولات", href: "#products", icon: Package },
  {
    id: "categories",
    label: "دسته‌بندی‌ها",
    href: "#categories",
    icon: LayoutGrid,
  },
  { id: "blog", label: "وبلاگ", href: "#blog", icon: Newspaper },
  { id: "about", label: "درباره ما", href: "#about", icon: Info },
  { id: "contact", label: "تماس با ما", href: "#contact", icon: Phone },
  {
    id: "assistant",
    label: "دستیار هوشمند",
    href: "#assistant",
    icon: Bot,
    badge: "جدید",
  },
];

// Floating dock navigation (right side)
export const dockNav: NavItem[] = [
  { id: "home", label: "خانه", href: "#home", icon: Home },
  { id: "products", label: "محصولات", href: "#products", icon: Package },
  {
    id: "categories",
    label: "دسته‌بندی‌ها",
    href: "#categories",
    icon: LayoutGrid,
  },
  { id: "blog", label: "وبلاگ", href: "#blog", icon: Newspaper },
  {
    id: "assistant",
    label: "دستیار هوشمند",
    href: "#assistant",
    icon: Bot,
    badge: "جدید",
  },
  { id: "profile", label: "پروفایل", href: "#profile", icon: User },
];
