"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Send,
  X,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

interface CopyTradingLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectHref: string;
}

type ChartTab = "gain" | "profit" | "summary";

const ACTIVE_PAIRS = [
  "XAUUSD",
  "BTCUSD",
  "ETHUSD",
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCHF",
  "USDCAD",
  "AUDUSD",
  "NZDUSD",
  "EURJPY",
  "CHFJPY",
  "AUDJPY",
];

export default function CopyTradingLiveModal({
  isOpen,
  onClose,
  connectHref,
}: CopyTradingLiveModalProps) {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const modal = t.services.copyTrading.liveModal;
  const widgetUrl = siteConfig.socials.copyTradingWidgetUrl?.trim() || "";
  const accountId = siteConfig.socials.copyTradingAccountId?.trim() || "";
  const hasWidget = Boolean(accountId || widgetUrl);

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<ChartTab>(accountId ? "gain" : "summary");
  const [refreshNonce, setRefreshNonce] = useState<number>(0);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    setRefreshNonce(Date.now());
    setRefreshKey((k) => k + 1);
    setImgLoaded(false);
    setImgError(false);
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

  const handleRefresh = () => {
    setIsRefreshing(true);
    setImgLoaded(false);
    setImgError(false);
    setRefreshNonce(Date.now());
    setRefreshKey((k) => k + 1);
    window.setTimeout(() => setIsRefreshing(false), 650);
  };

  const handleTabChange = (tab: ChartTab) => {
    if (tab === activeTab) return;
    setImgLoaded(false);
    setImgError(false);
    setActiveTab(tab);
    setRefreshKey((k) => k + 1);
  };

  const getChartSrc = (): string => {
    const nonce = refreshNonce || 1;
    if (activeTab === "gain" && accountId) {
      return `https://widgets.myfxbook.com/custom-widget?id=${accountId}&type=2&color=black&bart=1&linet=0&bgColor=182338&gridColor=3b4d6b&lineColor=00e676&barColor=38bdf8&fontColor=ffffff&title=VitaNex%20AItradeBot%20v5.05&titles=20&chartbgc=0d1422&width=760&height=340&_t=${nonce}`;
    }
    if (activeTab === "profit" && accountId) {
      return `https://widgets.myfxbook.com/custom-widget?id=${accountId}&type=2&color=black&bart=1&linet=2&bgColor=182338&gridColor=3b4d6b&lineColor=00e676&barColor=38bdf8&fontColor=ffffff&title=VitaNex%20AItradeBot%20v5.05&titles=20&chartbgc=0d1422&width=760&height=340&_t=${nonce}`;
    }
    // ВАЖНО: для large.jpg НЕ добавлять query string (?t=...), иначе Myfxbook отдаёт 404
    return widgetUrl;
  };

  const activeSrc = getChartSrc();
  const availableTabs: { id: ChartTab; label: string }[] = [
    ...(accountId
      ? [
          { id: "gain" as const, label: modal.tabGain },
          { id: "profit" as const, label: modal.tabProfit },
        ]
      : []),
    ...(widgetUrl ? [{ id: "summary" as const, label: modal.tabSummary }] : []),
  ];

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="copy-trading-live-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          style={{
            paddingTop: "max(20px, env(safe-area-inset-top))",
            paddingBottom: "max(20px, env(safe-area-inset-bottom))",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-emerald-500/35 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
          >
            {/* Шапка окна */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#111622]/95 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-emerald-500/40 bg-[#07090E] shadow-[0_0_20px_rgba(0,230,118,0.18)]">
                  <img
                    src={assetPath("/logos/vitanext-ai-bot.jpg")}
                    alt={modal.widgetCardTitle}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-1 bottom-1 h-2.5 w-2.5 rounded-full bg-[#00E676] ring-2 ring-[#07090E]" />
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-700 dark:text-[#00E676]">
                    <span className="h-2 w-2 rounded-full bg-[#00E676] animate-pulse" />
                    <span>{modal.badge}</span>
                  </div>
                  <h3 className="mt-1 font-heading text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white truncate">
                    {modal.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {hasWidget && (
                  <button
                    type="button"
                    onClick={handleRefresh}
                    aria-label={modal.refreshLabel}
                    title={modal.refreshLabel}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-emerald-500" : ""}`}
                    />
                    <span className="hidden sm:inline">{modal.refreshLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={modal.closeLabel}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Содержимое окна */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
              {hasWidget ? (
                <>
                  {/* Статус независимой верификации */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Activity className="h-4 w-4 text-emerald-600 dark:text-[#00E676] shrink-0" />
                      <span>{modal.widgetCardTitle}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-[#00E676]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{modal.verifiedTrackLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-[#00E676]">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>{modal.verifiedPrivLabel}</span>
                      </span>
                    </div>
                  </div>

                  {/* Тёмный высокочёткий терминальный виджет Myfxbook (без внешних ссылок на тип счёта) */}
                  <div className="relative overflow-hidden rounded-2xl border border-emerald-500/35 bg-[#0B1120] p-3.5 sm:p-4 shadow-[0_18px_48px_rgba(0,230,118,0.14)]">
                    <div className="pointer-events-none absolute -top-20 left-1/2 h-36 w-2/3 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />

                    {/* Панель переключения режимов графика */}
                    <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#00E676]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] animate-pulse" />
                        <span>LIVE • MYFXBOOK</span>
                      </span>

                      {availableTabs.length > 1 && (
                        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#111827] p-1">
                          {availableTabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => handleTabChange(tab.id)}
                                className={`rounded-lg px-2.5 py-1 text-[11px] transition cursor-pointer ${
                                  isActive
                                    ? "bg-[#00E676] font-bold text-[#07090E] shadow-sm"
                                    : "font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                                }`}
                              >
                                {tab.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Область графика */}
                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#182338]">
                      {!imgLoaded && !imgError && (
                        <div className="flex min-h-[260px] w-full items-center justify-center bg-[#111827] text-xs font-mono text-emerald-400">
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          <span>{modal.refreshLabel}...</span>
                        </div>
                      )}
                      {imgError ? (
                        <div className="flex min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-[#111827] px-6 py-8 text-center">
                          <Activity className="h-7 w-7 text-emerald-400/80" />
                          <p className="max-w-sm text-xs sm:text-sm text-slate-300">
                            {modal.autoSyncNote}
                          </p>
                          <button
                            type="button"
                            onClick={handleRefresh}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 text-xs font-semibold text-[#00E676] hover:bg-emerald-500/25 transition cursor-pointer"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            <span>{modal.refreshLabel}</span>
                          </button>
                        </div>
                      ) : activeTab === "summary" ? (
                        <div
                          className={`${
                            imgLoaded ? "bg-[#111827] px-3 py-4 sm:px-5 sm:py-5" : "h-0 overflow-hidden"
                          }`}
                        >
                          <div className="mx-auto max-w-[540px] overflow-hidden rounded-xl border border-white/10 bg-[#121926] shadow-lg">
                            <img
                              key={`${activeTab}-${refreshKey}`}
                              src={activeSrc}
                              alt={`${modal.widgetCardTitle} — Verified by Myfxbook`}
                              referrerPolicy="no-referrer"
                              onLoad={() => {
                                setImgLoaded(true);
                                setImgError(false);
                              }}
                              onError={() => {
                                setImgLoaded(true);
                                setImgError(true);
                              }}
                              className={`-mt-[10.8%] block w-full h-auto select-none transition-opacity duration-300 [filter:invert(0.92)_hue-rotate(180deg)_contrast(1.15)_brightness(1.12)] ${
                                imgLoaded ? "opacity-100" : "opacity-0"
                              }`}
                            />
                          </div>
                        </div>
                      ) : (
                        <img
                          key={`${activeTab}-${refreshKey}`}
                          src={activeSrc}
                          alt={`${modal.widgetCardTitle} — Verified by Myfxbook`}
                          referrerPolicy="no-referrer"
                          onLoad={() => {
                            setImgLoaded(true);
                            setImgError(false);
                          }}
                          onError={() => {
                            setImgLoaded(true);
                            setImgError(true);
                          }}
                          className={`block w-full h-auto select-none transition-opacity duration-300 ${
                            imgLoaded ? "opacity-100" : "h-0 opacity-0"
                          }`}
                        />
                      )}
                    </div>
                  </div>

                  {/* Ключевые правила риск-менеджмента */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {modal.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111622] px-3 py-2.5 text-center font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Активные инструменты (13 пар) */}
                  <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#111622]/70 p-4">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span>{modal.pairsLabel}</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {ACTIVE_PAIRS.map((pair) => (
                        <span
                          key={pair}
                          className={`rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold ${
                            pair === "XAUUSD" || pair === "BTCUSD" || pair === "ETHUSD"
                              ? "border-[#D4AF37]/40 bg-[#D4AF37]/12 text-amber-700 dark:text-[#F5B041]"
                              : "border-slate-200 dark:border-white/10 bg-white dark:bg-[#07090E]/70 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {pair}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {modal.autoSyncNote}
                  </p>
                </>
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
    </AnimatePresence>,
    document.body
  );
}
