export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  accent: string;
  emoji: string;
  gradient: string;
  author: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "راهنمای کامل انتخاب عطر مناسب شخصیت شما",
    excerpt:
      "هر عطر داستانی دارد و انتخاب درست عطر می‌تواند امضای شخصی شما باشد. در این مقاله با نتهای عطری آشنا می‌شوید.",
    category: "عطر و ادکلن",
    date: "۱۲ مرداد ۱۴۰۳",
    readTime: "۸ دقیقه",
    accent: "#ff4f87",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #ff4f8722 0%, #ff9fbd22 100%)",
    author: "تیم زیبایی شنل",
  },
  {
    id: "b2",
    title: "روتین مراقبت از پوست برای پاییز و زمستان",
    excerpt:
      "با تغییر فصل، نیازهای پوست شما نیز تغییر می‌کند. روتین کامل مراقبت از پوست برای حفظ درخشندگی در فصول سرد.",
    category: "مراقبت پوست",
    date: "۸ مرداد ۱۴۰۳",
    readTime: "۶ دقیقه",
    accent: "#ffd85c",
    emoji: "💧",
    gradient: "linear-gradient(135deg, #ffd85c22 0%, #ff9fbd22 100%)",
    author: "دکتر مریم احمدی",
  },
  {
    id: "b3",
    title: "ترندهای آرایشی پاییز ۱۴۰۳ که باید بدانید",
    excerpt:
      "از لبهای تیره تا چشمهای دودی، ترندهای آرایشی این فصل را کشف کنید و استایل منحصربه‌فرد خود را بسازید.",
    category: "ترندها",
    date: "۵ مرداد ۱۴۰۳",
    readTime: "۵ دقیقه",
    accent: "#b95cff",
    emoji: "✨",
    gradient: "linear-gradient(135deg, #b95cff22 0%, #ff9fbd22 100%)",
    author: "استایشن شنل",
  },
];
