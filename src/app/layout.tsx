import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { AppSettingsProvider } from "@/context/AppSettingsContext";
import { PWAInstallProvider } from "@/context/PWAInstallContext";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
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
    type: "website",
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
      </head>
      <body className="min-h-screen bg-[#F8FAFC] dark:bg-[#07090E] font-sans text-slate-900 dark:text-slate-100 antialiased selection:bg-[#D4AF37] selection:text-[#07090E]">
        <AppSettingsProvider>
          <PWAInstallProvider>{children}</PWAInstallProvider>
        </AppSettingsProvider>
      </body>
    </html>
  );
}
