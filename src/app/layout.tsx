import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { SITE_URL } from "@/lib/seo";
import { withBasePath } from "@/lib/basePath";

const display = Manrope({
  variable: "--font-display-face",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body-face",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CEO WEB — Сайты для бизнеса",
    template: "%s — CEO WEB",
  },
  description:
    "Создание современных сайтов для бизнеса: структура, дизайн, разработка и адаптация под мобильные устройства. CEO WEB.",
  keywords: [
    "разработка сайтов",
    "создание сайта для бизнеса",
    "landing page",
    "сайт под ключ",
    "CEO WEB",
  ],
  openGraph: {
    title: "CEO WEB — Сайты для бизнеса",
    description:
      "Создание современных сайтов для бизнеса: структура, дизайн, разработка и адаптация под мобильные устройства.",
    url: SITE_URL,
    siteName: "CEO WEB",
    locale: "ru_RU",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: withBasePath("/favicon.svg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <Header />
        <main className="flex-1 pb-[68px] md:pb-0">{children}</main>
        <Footer />
        <MobileCta />
      </body>
    </html>
  );
}
