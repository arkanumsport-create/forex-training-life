"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Send, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

interface CopyTradingLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectHref: string;
}

export default function CopyTradingLiveModal({
  isOpen,
  onClose,
  connectHref,
}: CopyTradingLiveModalProps) {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const modal = t.services.copyTrading.liveModal;
  const widgetUrl = siteConfig.socials.copyTradingWidgetUrl?.trim() || "";

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="copy-trading-live-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[165] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          style={{
            paddingTop: "max(16px, env(safe-area-inset-top))",
            paddingBottom: "max(16px, env(safe-area-inset-bottom))",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-emerald-500/35 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white shadow-2xl"
          >
            {/* Шапка окна */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#111622]/95 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-700 dark:text-[#00E676]">
                  <span className="h-2 w-2 rounded-full bg-[#00E676] animate-pulse" />
                  <span>{modal.badge}</span>
                </div>
                <h3 className="mt-1.5 font-heading text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {modal.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={modal.closeLabel}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Содержимое окна */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {widgetUrl ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/12 bg-[#07090E] p-3">
                  <iframe
                    src={widgetUrl}
                    title={modal.title}
                    className="h-[340px] w-full rounded-xl border-0 bg-[#07090E]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-50/90 dark:bg-[#111622] px-6 py-10 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-[#00E676]">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-heading text-base sm:text-xl font-bold text-slate-900 dark:text-white">
                    {modal.comingSoonTitle}
                  </h4>
                  <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {modal.comingSoonDesc}
                  </p>
                </div>
              )}
            </div>

            {/* Нижняя панель с кнопкой подключения в Telegram */}
            <div className="flex flex-col gap-3 border-t border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#111622]/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.services.copyTrading.disclaimer}
              </p>
              <a
                href={connectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E676] to-[#10B981] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-lg hover:brightness-105 transition"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>
                  {modal.connectBtnLabel} ({siteConfig.socials.telegramCopyTrading.handle})
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
