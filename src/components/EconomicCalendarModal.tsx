"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  RefreshCw,
  X,
  Activity,
  ExternalLink,
  Newspaper,
  LayoutGrid,
} from "lucide-react";
import { assetPath } from "@/config/siteConfig";
import { useAppSettings, type Language } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

type ImpactLevel = "all" | "high" | "medium" | "low";
type CalendarTabMode = "events" | "widget";

interface RawCalendarEvent {
  id: string;
  eventId?: string;
  time: string;
  countryCode?: string;
  currency?: string;
  name: string;
  importance?: string;
  unit?: string | null;
  multiplier?: string | null;
  digits?: number | null;
  actual?: number | null;
  forecast?: number | null;
  previous?: number | null;
  sourceUrl?: string | null;
}

const IMPACT_MAP: Record<ImpactLevel, string> = {
  all: "-1,0,1",
  high: "1",
  medium: "0",
  low: "-1",
};

const CALENDAR_API_URL =
  "https://biquote.io/api/calendar?countries=US,EU,GB,JP,CH,CA,AU,NZ,CN";

const LOCALE_MAP: Record<Language, string> = {
  ru: "ru-RU",
  en: "en-US",
  tr: "tr-TR",
  es: "es-ES",
};

function BullIcon({ className = "h-4 w-4" }: { className?: string }) {
  const src = assetPath("/icons/bull-head.png");
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

function BullRating({
  count,
  colorClass,
  sizeClass = "h-4 w-4",
}: {
  count: 1 | 2 | 3;
  colorClass: string;
  sizeClass?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${colorClass}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <BullIcon key={idx} className={`${sizeClass} shrink-0`} />
      ))}
    </span>
  );
}

function normalizeImportance(imp?: string): "high" | "medium" | "low" {
  if (imp === "high") return "high";
  if (imp === "medium") return "medium";
  return "low";
}

function formatMetric(
  value: number | null | undefined,
  unit?: string | null,
  multiplier?: string | null,
  digits?: number | null
): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";

  const decimals =
    typeof digits === "number" && digits >= 0 && digits <= 4
      ? digits
      : Number.isInteger(value)
      ? 0
      : 2;

  let formatted = value.toFixed(decimals);
  if (multiplier === "thousands") formatted += "K";
  else if (multiplier === "millions") formatted += "M";
  else if (multiplier === "billions") formatted += "B";

  if (unit === "percent") formatted += "%";
  return formatted;
}

function buildNewsSearchUrl(ev: RawCalendarEvent, lang: Language): string {
  const q = `${ev.currency || ev.countryCode || ""} ${ev.name}`.trim();
  return `https://www.google.com/search?q=${encodeURIComponent(q)}&tbm=nws&hl=${lang}`;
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

  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<CalendarTabMode>("events");
  const [impact, setImpact] = useState<ImpactLevel>("all");
  const [currencyFilter, setCurrencyFilter] = useState<string>("ALL");
  const [refreshTick, setRefreshTick] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const [events, setEvents] = useState<RawCalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  const widgetContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // Автообновление каждые 5 минут пока окно открыто
  useEffect(() => {
    if (!isOpen) return;
    setLastUpdated(formatNow());
    const timer = window.setInterval(() => {
      setRefreshTick((prev) => prev + 1);
      setLastUpdated(formatNow());
    }, 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, formatNow]);

  // Загрузка живых событий с кликабельными ссылками (с мягким переходом на виджет при сбое)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const controller = new AbortController();

    async function loadEvents() {
      setIsLoading(true);
      setFetchError(false);
      try {
        const res = await fetch(CALENDAR_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = (await res.json()) as RawCalendarEvent[];
        if (!cancelled && Array.isArray(raw)) {
          const sorted = [...raw].sort(
            (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()
          );
          setEvents(sorted);
        }
      } catch {
        if (!cancelled && !controller.signal.aborted) {
          setFetchError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadEvents();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [isOpen, refreshTick]);

  // Блокировка скролла и закрытие по Escape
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

  // Виджет TradingView (по желанию во 2-й вкладке или как резерв)
  useEffect(() => {
    if (!isOpen || (viewMode !== "widget" && !fetchError)) return;
    const container = widgetContainerRef.current;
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
  }, [isOpen, viewMode, fetchError, theme, lang, impact, refreshTick]);

  const currencies = useMemo(() => {
    const set = new Set<string>();
    events.forEach((ev) => {
      if (ev.currency) set.add(ev.currency);
    });
    return ["ALL", ...Array.from(set)];
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const imp = normalizeImportance(ev.importance);
      if (impact !== "all" && imp !== impact) return false;
      if (currencyFilter !== "ALL" && ev.currency !== currencyFilter) return false;
      return true;
    });
  }, [events, impact, currencyFilter]);

  const groupedEvents = useMemo(() => {
    const groups: { dateLabel: string; items: RawCalendarEvent[] }[] = [];
    const map = new Map<string, RawCalendarEvent[]>();

    filteredEvents.forEach((ev) => {
      const dt = new Date(ev.time);
      const label = Number.isNaN(dt.getTime())
        ? ev.time
        : dt.toLocaleDateString(LOCALE_MAP[lang], {
            weekday: "short",
            day: "numeric",
            month: "long",
          });
      if (!map.has(label)) {
        const list: RawCalendarEvent[] = [];
        map.set(label, list);
        groups.push({ dateLabel: label, items: list });
      }
      map.get(label)!.push(ev);
    });

    return groups;
  }, [filteredEvents, lang]);

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-start sm:items-center justify-center bg-black/80 backdrop-blur-md px-2.5 sm:px-6 pb-4"
          style={{
            paddingTop: "max(84px, calc(env(safe-area-inset-top) + 74px))",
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
            className="relative flex h-[calc(100dvh-106px)] sm:h-[82dvh] max-h-[780px] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 shadow-2xl"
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
                    <RefreshCw
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isLoading ? "animate-spin" : ""
                      }`}
                    />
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

              {/* Фильтры важности (с новой головой быка) + переключение режима */}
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

                <div className="flex flex-wrap items-center gap-2">
                  {!fetchError && (
                    <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/12 bg-slate-100 dark:bg-[#141A26] p-0.5">
                      <button
                        type="button"
                        onClick={() => setViewMode("events")}
                        className={`inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition cursor-pointer ${
                          viewMode === "events"
                            ? "bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white shadow-sm"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <Newspaper className="h-3 w-3" />
                        <span>{cm.viewFeedTab}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode("widget")}
                        className={`inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition cursor-pointer ${
                          viewMode === "widget"
                            ? "bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white shadow-sm"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <LayoutGrid className="h-3 w-3" />
                        <span>{cm.viewWidgetTab}</span>
                      </button>
                    </div>
                  )}

                  {lastUpdated && (
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {cm.updatedPrefix} {lastUpdated}
                    </span>
                  )}
                </div>
              </div>

              {/* Быстрый фильтр по валютам в ленте новостей */}
              {viewMode === "events" && !fetchError && currencies.length > 2 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {currencies.map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrencyFilter(cur)}
                      className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold transition cursor-pointer border ${
                        currencyFilter === cur
                          ? "border-amber-500 bg-amber-500/18 text-amber-800 dark:text-[#F5B041]"
                          : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111622] text-slate-600 dark:text-slate-300 hover:border-amber-400/60"
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Основная область календаря */}
            <div className="relative flex-1 overflow-y-auto p-3 sm:p-4 bg-slate-50 dark:bg-[#07090E]">
              {viewMode === "widget" || fetchError ? (
                <div className="h-full min-h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131722]">
                  <div
                    ref={widgetContainerRef}
                    className="tradingview-widget-container w-full"
                    style={{ height: "calc(100% + 36px)" }}
                  />
                </div>
              ) : isLoading && events.length === 0 ? (
                <div className="flex h-full min-h-[280px] items-center justify-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {cm.loadingText}
                </div>
              ) : groupedEvents.length === 0 ? (
                <div className="flex h-full min-h-[280px] items-center justify-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {cm.emptyText}
                </div>
              ) : (
                <div className="space-y-4">
                  {groupedEvents.map((group) => (
                    <div
                      key={group.dateLabel}
                      className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111622] shadow-sm"
                    >
                      <div className="border-b border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#161D2D] px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        {group.dateLabel}
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-200/80 dark:border-white/8 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <tr>
                              <th className="py-2 pl-4 pr-2 whitespace-nowrap">{cm.colTime}</th>
                              <th className="py-2 px-2 whitespace-nowrap">{cm.colCurrency}</th>
                              <th className="py-2 px-2 whitespace-nowrap">{cm.colImpact}</th>
                              <th className="py-2 px-2">{cm.colEvent}</th>
                              <th className="py-2 px-2 text-right whitespace-nowrap">{cm.colActual}</th>
                              <th className="py-2 px-2 text-right whitespace-nowrap">{cm.colForecast}</th>
                              <th className="py-2 pl-2 pr-4 text-right whitespace-nowrap">{cm.colPrevious}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70 dark:divide-white/8">
                            {group.items.map((ev) => {
                              const imp = normalizeImportance(ev.importance);
                              const bullCount: 1 | 2 | 3 =
                                imp === "high" ? 3 : imp === "medium" ? 2 : 1;
                              const bullColor =
                                imp === "high"
                                  ? "text-rose-600 dark:text-[#FF3D57]"
                                  : imp === "medium"
                                  ? "text-amber-600 dark:text-[#F5B041]"
                                  : "text-slate-500 dark:text-slate-300";

                              const dt = new Date(ev.time);
                              const timeStr = Number.isNaN(dt.getTime())
                                ? "—"
                                : dt.toLocaleTimeString(LOCALE_MAP[lang], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  });

                              const actualStr = formatMetric(
                                ev.actual,
                                ev.unit,
                                ev.multiplier,
                                ev.digits
                              );
                              const forecastStr = formatMetric(
                                ev.forecast,
                                ev.unit,
                                ev.multiplier,
                                ev.digits
                              );
                              const prevStr = formatMetric(
                                ev.previous,
                                ev.unit,
                                ev.multiplier,
                                ev.digits
                              );

                              const newsUrl = buildNewsSearchUrl(ev, lang);

                              const actualBetter =
                                ev.actual !== null &&
                                ev.actual !== undefined &&
                                ev.forecast !== null &&
                                ev.forecast !== undefined &&
                                ev.actual > ev.forecast;
                              const actualWorse =
                                ev.actual !== null &&
                                ev.actual !== undefined &&
                                ev.forecast !== null &&
                                ev.forecast !== undefined &&
                                ev.actual < ev.forecast;

                              return (
                                <tr
                                  key={ev.id}
                                  className="hover:bg-slate-50/90 dark:hover:bg-white/[0.04] transition-colors"
                                >
                                  <td className="py-2.5 pl-4 pr-2 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                    {timeStr}
                                  </td>
                                  <td className="py-2.5 px-2 whitespace-nowrap">
                                    <span className="inline-flex rounded-md border border-slate-200 dark:border-white/12 bg-slate-100 dark:bg-white/6 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-800 dark:text-slate-200">
                                      {ev.currency || ev.countryCode || "FX"}
                                    </span>
                                  </td>
                                  <td className="py-2.5 px-2 whitespace-nowrap">
                                    <BullRating
                                      count={bullCount}
                                      colorClass={bullColor}
                                      sizeClass="h-3.5 w-3.5 sm:h-4 sm:w-4"
                                    />
                                  </td>
                                  <td className="py-2.5 px-2 min-w-[200px]">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <a
                                        href={newsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-white hover:text-amber-700 dark:hover:text-[#F5B041] hover:underline transition-colors"
                                      >
                                        <span>{ev.name}</span>
                                        <ExternalLink className="h-3 w-3 shrink-0 opacity-65 group-hover:opacity-100" />
                                      </a>

                                      {ev.sourceUrl && (
                                        <a
                                          href={ev.sourceUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 rounded-md border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500/20 transition"
                                        >
                                          <span>{cm.openSourceLabel}</span>
                                          <ExternalLink className="h-2.5 w-2.5" />
                                        </a>
                                      )}
                                    </div>
                                  </td>
                                  <td
                                    className={`py-2.5 px-2 text-right font-mono font-bold whitespace-nowrap ${
                                      actualBetter
                                        ? "text-emerald-600 dark:text-[#00E676]"
                                        : actualWorse
                                        ? "text-rose-600 dark:text-[#FF3D57]"
                                        : "text-slate-900 dark:text-white"
                                    }`}
                                  >
                                    {actualStr}
                                  </td>
                                  <td className="py-2.5 px-2 text-right font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                    {forecastStr}
                                  </td>
                                  <td className="py-2.5 pl-2 pr-4 text-right font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                    {prevStr}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Легенда быков внизу */}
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

  return createPortal(modalContent, document.body);
}
