import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Epilogue } from "next/font/google";

import "@/app/globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/i18n/dictionaries";
import {
  htmlLang,
  isLocale,
  locales,
  ogLocale,
  type Locale,
} from "@/i18n/config";
import { siteConfig } from "@/data/site";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-epilogue",
  display: "swap",
});

/** Gera as rotas estáticas /pt e /en no export. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fd" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1733" },
  ],
  colorScheme: "dark light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const url = `${siteConfig.url}/${locale}/`;

  const keywords =
    locale === "pt"
      ? [
        "Riad Makarem",
        "desenvolvedor full stack",
        "UX designer",
        "UI designer",
        "desenvolvimento web",
        "front-end",
        "landing page",
        "freelancer",
        "portfólio",
        "ChronoKairo",
      ]
      : [
        "Riad Makarem",
        "full stack developer",
        "UX designer",
        "UI designer",
        "web development",
        "front-end",
        "landing page",
        "freelancer",
        "portfolio",
        "ChronoKairo",
      ];

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.meta.title,
      template: `%s · ${siteConfig.name}`,
    },
    description: dict.meta.description,
    keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      shortcut: "/favicon.svg",
      apple: "/favicon.svg",
    },
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${siteConfig.url}/pt/`,
        en: `${siteConfig.url}/en/`,
        "x-default": `${siteConfig.url}/pt/`,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale as Locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocale[l]),
      url,
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      dir="ltr"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={epilogue.variable}
    >
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
          >
            {dict.actions.skipToContent}
          </a>
          <Header locale={locale} dict={dict} />
          {children}
          <Footer locale={locale} dict={dict} />
          <JsonLd locale={locale} dict={dict} />
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
