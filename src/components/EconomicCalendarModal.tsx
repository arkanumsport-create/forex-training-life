"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, RefreshCw, X, Activity } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

type ImpactLevel = "all" | "high" | "medium" | "low";

const IMPACT_MAP: Record<ImpactLevel, string> = {
  all: "-1,0,1",
  high: "1",
  medium: "0",
  low: "-1",
};

function BullIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.2 4.5C3.5 6.4 4.1 8.5 5.6 9.8L6.6 10.7C6.2 11.7 6 12.8 6 14c0 3.3 2.7 6 6 6s6-2.7 6-6c0-1.2-.2-2.3-.6-3.3l1-.9c1.5-1.3 2.1-3.4 1.4-5.3-.2-.5-.8-.5-1.1-.1-.7 1-1.7 1.8-3 2.1-.9-.3-1.8-.5-2.7-.5h-2c-.9 0-1.8.2-2.7.5-1.3-.3-2.3-1.1-3-2.1-.3-.4-.9-.4-1.1.1ZM9.5 13a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Zm5 0a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Zm-4 4.2c.5-.4 1-.6 1.5-.6s1 .2 1.5.6a.7.7 0 0 1-.4 1.2h-2.2a.7.7 0 0 1-.4-1.2Z" />
    </svg>
  );
}

function BullRating({
  count,
  colorClass,
}: {
  count: 1 | 2 | 3;
  colorClass: string;
}) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${colorClass}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <BullIcon key={idx} className="h-3.5 w-3.5 shrink-0" />
      ))}
    </span>
  );
}

export default function EconomicCalendarModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { lang, theme } = useAppSettings();
  const t = getT(lang);
  const cm = t.hero.quotesPanel.calendarModal;

  const [impact, setImpact] = useState<ImpactLevel>("all");
  const [refreshTick, setRefreshTick] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const containerRef = useRef<HTMLDivElement | null>(null);

  const formatNow = useCallback(() => {
    try {
      return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch {
      return "";
    }
  }, []);

  const triggerRefresh = useCallback(() => {
    setRefreshTick((prev) => prev + 1);
    setLastUpdated(formatNow());
  }, [formatNow]);

  useEffect(() => {
    if (!isOpen) return;
    setLastUpdated(formatNow());
    const timer = window.setInterval(() => {
      setRefreshTick((prev) => prev + 1);
      setLastUpdated(formatNow());
    }, 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, formatNow]);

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

  useEffect(() => {
    if (!isOpen) return;
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.width = "100%";
    widgetDiv.style.height = "100%";
    container.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      colorTheme: theme,
      isTransparent: false,
      width: "100%",
      height: "100%",
      locale: lang,
      importanceFilter: IMPACT_MAP[impact],
      countryFilter: "us,eu,gb,jp,ch,ca,au,nz,cn",
    });
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [isOpen, theme, lang, impact, refreshTick]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[155] flex items-center justify-center bg-black/80 backdrop-blur-md p-2.5 sm:p-6"
          style={{
            paddingTop: "max(16px, env(safe-area-inset-top))",
            paddingBottom: "max(16px, env(safe-area-inset-bottom))",
            paddingLeft: "max(12px, env(safe-area-inset-left))",
            paddingRight: "max(12px, env(safe-area-inset-right))",
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="economic-calendar-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 shadow-2xl"
          >
            {/* Шапка календаря */}
            <div className="border-b border-slate-200 dark:border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-md">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-[#F5B041]">
                        {cm.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                        <Activity className="h-2.5 w-2.5 animate-pulse" />
                        <span>LIVE</span>
                      </span>
                    </div>
                    <h3
                      id="economic-calendar-title"
                      className="font-heading text-base sm:text-xl font-bold text-slate-900 dark:text-white truncate"
                    >
                      {cm.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={triggerRefresh}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/12 px-3 text-xs font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#F59E0B] hover:text-white transition cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">{cm.refreshBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={cm.closeBtn}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 hover:border-[#F59E0B] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                {cm.subtitle}
              </p>

              {/* Фильтр важности: 3 бычка / 2 бычка / 1 бычок */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setImpact("all")}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition cursor-pointer ${
                      impact === "all"
                        ? "border-[#F59E0B] bg-gradient-to-r from-[#D97706] to-[#EA580C] text-white shadow-sm"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#141A26] text-slate-800 dark:text-slate-200 hover:border-[#F59E0B]/60"
                    }`}
                  >
                    <span>{cm.filterAll}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setImpact("high")}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition cursor-pointer ${
                      impact === "high"
                        ? "border-rose-500 bg-rose-500/18 text-rose-700 dark:text-[#FF5C72] ring-1 ring-rose-500/40"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#141A26] text-slate-800 dark:text-slate-200 hover:border-rose-500/50"
                    }`}
                  >
                    <BullRating
                      count={3}
                      colorClass="text-rose-600 dark:text-[#FF3D57]"
                    />
                    <span>{cm.filterHigh}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setImpact("medium")}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition cursor-pointer ${
                      impact === "medium"
                        ? "border-amber-500 bg-amber-500/18 text-amber-800 dark:text-[#F5B041] ring-1 ring-amber-500/40"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#141A26] text-slate-800 dark:text-slate-200 hover:border-amber-500/50"
                    }`}
                  >
                    <BullRating
                      count={2}
                      colorClass="text-amber-600 dark:text-[#F5B041]"
                    />
                    <span>{cm.filterMedium}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setImpact("low")}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition cursor-pointer ${
                      impact === "low"
                        ? "border-sky-500 bg-sky-500/18 text-sky-700 dark:text-[#38BDF8] ring-1 ring-sky-500/40"
                        : "border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#141A26] text-slate-800 dark:text-slate-200 hover:border-sky-500/50"
                    }`}
                  >
                    <BullRating
                      count={1}
                      colorClass="text-slate-500 dark:text-slate-300"
                    />
                    <span>{cm.filterLow}</span>
                  </button>
                </div>

                {lastUpdated && (
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {cm.updatedPrefix} {lastUpdated} • {cm.autoRefreshNote}
                  </span>
                )}
              </div>
            </div>

            {/* Область реального экономического календаря (без внешних переходов) */}
            <div className="relative flex-1 overflow-hidden p-3 sm:p-4 bg-slate-50 dark:bg-[#07090E]">
              <div className="h-full w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131722]">
                <div
                  ref={containerRef}
                  className="tradingview-widget-container w-full"
                  style={{ height: "calc(100% + 36px)" }}
                />
              </div>
            </div>

            {/* Легенда бычков внизу */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 dark:border-white/10 px-4 py-2.5 sm:px-6 text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-[#0B0E14]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <BullRating
                    count={3}
                    colorClass="text-rose-600 dark:text-[#FF3D57]"
                  />
                  <span>= {cm.filterHigh}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <BullRating
                    count={2}
                    colorClass="text-amber-600 dark:text-[#F5B041]"
                  />
                  <span>= {cm.filterMedium}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <BullRating
                    count={1}
                    colorClass="text-slate-500 dark:text-slate-300"
                  />
                  <span>= {cm.filterLow}</span>
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {cm.legendNote}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
