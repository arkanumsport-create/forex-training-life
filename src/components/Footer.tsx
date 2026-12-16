"use client";

import React from "react";
import {
  Send,
  Youtube,
  Instagram,
  Download,
  Smartphone,
  ShieldAlert,
  ExternalLink,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { NAV_ITEMS } from "@/config/navigation";
import { usePWAInstall } from "@/context/PWAInstallContext";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Footer({
  onOpenProducts,
}: {
  onOpenProducts?: () => void;
}) {
  const { triggerInstall, openHelpModal } = usePWAInstall();
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <footer
      id="contacts"
      style={{
        paddingBottom: "max(36px, calc(env(safe-area-inset-bottom) + 20px))",
      }}
      className="relative bg-transparent pt-14 text-slate-600 dark:text-slate-400"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="module-open">
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0F141F]/74 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={assetPath("/logo.png")}
                    alt={siteConfig.name}
                    className="h-12 w-12 rounded-xl border border-[#D4AF37]/60 object-cover shadow shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      ForexTraining <span className="text-amber-600 dark:text-[#D4AF37]">Life</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {siteConfig.tagline}
                    </p>
                  </div>
                </div>
                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.footer.desc}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={siteConfig.socials.telegramPersonal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1.5 font-mono text-[11px] font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition"
                  >
                    <Send className="h-3 w-3 shrink-0" />
                    <span>{siteConfig.socials.telegramPersonal.handle}</span>
                  </a>
                  <a
                    href={siteConfig.socials.telegramCopyTrading.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3 py-1.5 font-mono text-[11px] font-bold text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500 hover:text-[#07090E] transition"
                  >
                    <Send className="h-3 w-3 shrink-0" />
                    <span>Copy: {siteConfig.socials.telegramCopyTrading.handle}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <a
                  href={siteConfig.socials.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-sky-500/35 bg-white/95 dark:bg-[#07090E]/90 p-4 hover:border-sky-400 transition shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-[#38BDF8]">
                      <Send className="h-4 w-4" />
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#38BDF8]" />
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.footer.telegramTitle}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-sky-600 dark:text-[#38BDF8] truncate">
                      {siteConfig.socials.telegram.handle}
                    </div>
                  </div>
                </a>

                <a
                  href={siteConfig.socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-rose-500/35 bg-white/95 dark:bg-[#07090E]/90 p-4 hover:border-rose-500 transition shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 text-rose-600 dark:text-[#FF3D57]">
                      <Youtube className="h-4 w-4" />
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-rose-500" />
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.footer.youtubeTitle}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-rose-600 dark:text-[#FF3D57] truncate">
                      {siteConfig.socials.youtube.handle}
                    </div>
                  </div>
                </a>

                <a
                  href={siteConfig.socials.instagram.url}
                  target={
                    siteConfig.socials.instagram.url.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    siteConfig.socials.instagram.url.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col justify-between rounded-2xl border border-pink-500/35 bg-white/95 dark:bg-[#07090E]/90 p-4 hover:border-pink-500 transition shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/15 text-pink-600 dark:text-pink-400">
                      <Instagram className="h-4 w-4" />
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-pink-500" />
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.footer.instagramTitle}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-pink-600 dark:text-pink-400 truncate">
                      {siteConfig.socials.instagram.handle}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Компактный блок установки PWA */}
            <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-slate-200 dark:border-white/10 pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-amber-700 dark:text-[#D4AF37]">
                  <Smartphone className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {t.footer.pwaTitle}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.footer.pwaDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={triggerInstall}
                  className="flex-1 sm:flex-initial inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-4 text-xs font-bold text-[#07090E] shadow hover:brightness-105 transition cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.footer.installBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={openHelpModal}
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 dark:border-white/12 bg-white dark:bg-[#07090E] px-3 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-[#D4AF37] transition cursor-pointer"
                >
                  {t.footer.guideBtn}
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Дисклеймер о рисках */}
        <div className="mt-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-[#0F141F]/80 p-4 sm:p-5 backdrop-blur-md">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.footer.riskDisclaimer}
            </p>
          </div>
        </div>

        {/* Нижняя строка с единой навигацией */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 dark:border-white/10 pt-5 text-xs text-slate-600 dark:text-slate-400 sm:flex-row">
          <span>{t.footer.copyright}</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {NAV_ITEMS.filter((n) => n.id !== "contacts").map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={
                  item.key === "products"
                    ? (e) => {
                        e.preventDefault();
                        onOpenProducts?.();
                      }
                    : undefined
                }
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
