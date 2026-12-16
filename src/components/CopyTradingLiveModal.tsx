"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Clock,
  ShieldCheck,
  TrendingUp,
  Lock,
  Send,
  X,
  Sliders,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

interface CopyTradingLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectHref: string;
}

const TRACKED_PAIRS = ["XAU/USD", "EUR/USD", "GBP/USD", "USD/CAD", "USD/JPY", "USD/CHF"];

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

  const telemetryCards = [
    {
      icon: Activity,
      label: modal.statusLabel,
      value: modal.statusValue,
      tone: "emerald",
    },
    {
      icon: Clock,
      label: modal.timeframeLabel,
      value: modal.timeframeValue,
      tone: "sky",
    },
    {
      icon: ShieldCheck,
      label: modal.protectionLabel,
      value: modal.protectionValue,
      tone: "gold",
    },
    {
      icon: Sliders,
      label: modal.depositLabel,
      value: modal.depositValue,
      tone: "emerald",
    },
  ] as const;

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
            className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-emerald-500/35 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white shadow-2xl"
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
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {modal.subtitle}
                </p>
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

            {/* Прокручиваемое содержимое */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
              {/* Защитный баннер приватности (без депозита, сумм и типа счёта) */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/8 dark:bg-emerald-500/[0.07] p-3.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                <Lock className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-[#00E676]" />
                <span>{modal.privacyNotice}</span>
              </div>

              {/* 4 карточки параметров работы алгоритма 24/7 */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {telemetryCards.map((item) => {
                  const Icon = item.icon;
                  const iconColor =
                    item.tone === "emerald"
                      ? "text-emerald-600 dark:text-[#00E676]"
                      : item.tone === "sky"
                      ? "text-sky-600 dark:text-[#38BDF8]"
                      : "text-amber-600 dark:text-[#D4AF37]";

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-[#111622] p-4"
                    >
                      <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${iconColor}`} />
                        <span>{item.label}</span>
                      </div>
                      <div className="mt-1.5 font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Область живого виджета или приватной панели процентов */}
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
                <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-50/90 dark:bg-[#111622] p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-[#00E676]">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {modal.pendingWidgetTitle}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {modal.pendingWidgetDesc}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Торгуемые инструменты алгоритма (только тикеры, без лотов и сумм) */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#07090E]/75 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    {modal.pairsTitle}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {modal.pairsNote}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TRACKED_PAIRS.map((pair) => (
                    <span
                      key={pair}
                      className="rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-[#111622] px-3 py-1 font-mono text-xs font-bold text-slate-800 dark:text-slate-200"
                    >
                      {pair}
                    </span>
                  ))}
                </div>
              </div>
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
