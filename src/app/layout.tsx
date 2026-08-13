import type { Metadata } from "next";
import { Vazirmatn, Lalezar } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["arabic", "latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CHANEL BEAUTY | فروشگاه لوازم آرایشی لوکس",
  description:
    "فروشگاه آنلاین لوازم آرایشی و مراقبت از پوست اورجینال شنل. عطر، رژ لب، کرم، فاندیشن و محصولات آرایشی لوکس با اصالت تضمینی.",
  keywords: [
    "شنل",
    "آرایشی",
    "عطر",
    "رژ لب",
    "کرم پوست",
    "Chanel Beauty",
    "لوازم آرایشی",
  ],
  authors: [{ name: "CHANEL BEAUTY" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CHANEL BEAUTY | فروشگاه لوازم آرایشی لوکس",
    description: "محصولات آرایشی اورجینال شنل با اصالت تضمینی",
    siteName: "CHANEL BEAUTY",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${vazirmatn.variable} ${lalezar.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
