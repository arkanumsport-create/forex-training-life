import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { AppSettingsProvider } from "@/context/AppSettingsContext";
import { PWAInstallProvider } from "@/context/PWAInstallContext";

const CANONICAL_URL = "https://forextraininglife.pro/";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: [
    "ForexTraining Life",
    "обучение трейдингу",
    "форекс обучение",
    "торговые сигналы",
    "копи-трейдинг",
    "XAU/USD",
    "опционные уровни CME",
    "Smart Money",
    "Price Action",
    "ForexTraining Life Indicator",
    "VitaNext AI TradeBot",
    "forex trading signals",
    "crypto trading",
    "copy trading",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: assetPath("/manifest.json"),
  icons: {
    icon: assetPath("/favicon.png"),
    apple: assetPath("/icons/apple-touch-icon.png"),
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.shortName,
  },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: CANONICAL_URL,
    siteName: siteConfig.name,
    locale: "ru_RU",
    alternateLocale: ["en_US", "tr_TR", "es_ES"],
    type: "website",
    images: [
      {
        url: assetPath("/logo.png"),
        width: 512,
        height: 512,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [assetPath("/logo.png")],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090E" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
      sameAs: [
        siteConfig.socials.telegram.url,
        siteConfig.socials.youtube.url,
        siteConfig.socials.instagram.url,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: ["ru", "en", "tr", "es"],
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700;800&family=Manrope:wght@500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] dark:bg-[#07090E] font-sans text-slate-900 dark:text-slate-100 antialiased selection:bg-[#D4AF37] selection:text-[#07090E]">
        <AppSettingsProvider>
          <PWAInstallProvider>{children}</PWAInstallProvider>
        </AppSettingsProvider>
      </body>
    </html>
  );
}
