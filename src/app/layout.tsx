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
  themeColor: "#0B0E14",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700;800&family=Montserrat:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 dark:bg-[#0B0E14] font-sans text-slate-900 dark:text-white antialiased selection:bg-[#F5B041] selection:text-[#0B0E14]">
        <AppSettingsProvider>
          <PWAInstallProvider>{children}</PWAInstallProvider>
        </AppSettingsProvider>
      </body>
    </html>
  );
}
