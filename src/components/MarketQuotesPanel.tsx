"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LineChart,
  Activity,
  ArrowDownRight,
  CalendarDays,
  Calculator,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT, MARKET_QUOTES } from "@/config/translations";
import EconomicCalendarModal from "@/components/EconomicCalendarModal";

type QuoteCategory = "all" | "forex" | "crypto" | "stocks";

const QUICK_SYMBOLS = [
  "OANDA:XAUUSD",
  "FX:EURUSD",
  "BINANCE:BTCUSDT",
  "NASDAQ:AAPL",
  "NASDAQ:NVDA",
  "NASDAQ:AMZN",
];

export default function MarketQuotesPanel({
  onSelectChartSymbol,
}: {
  onSelectChartSymbol?: (tvSymbol: string) => void;
}) {
  const { lang, theme } = useAppSettings();
  const t = getT(lang);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<QuoteCategory>("all");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const hiddenAtRef = useRef<number | null>(null);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setRefreshKey((k) => k + 1);
    window.setTimeout(() => setIsRefreshing(false), 700);
  };

  useEffect(() => {
    const onOnline = () => setRefreshKey((k) => k + 1);
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAtRef.current = Date.now();
      } else if (
        hiddenAtRef.current !== null &&
        Date.now() - hiddenAtRef.current >= 120_000
      ) {
        hiddenAtRef.current = null;
        setRefreshKey((k) => k + 1);
      }
    };
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const categoryTabs = useMemo(
    () =>
      [
        { key: "all", label: t.hero.quotesPanel.tabAll },
        { key: "forex", label: t.hero.quotesPanel.tabForex },
        { key: "crypto", label: t.hero.quotesPanel.tabCrypto },
        { key: "stocks", label: t.hero.quotesPanel.tabStocks },
      ] as const,
    [
      t.hero.quotesPanel.tabAll,
      t.hero.quotesPanel.tabForex,
      t.hero.quotesPanel.tabCrypto,
      t.hero.quotesPanel.tabStocks,
    ]
  );

  const activeSymbols = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? MARKET_QUOTES
        : MARKET_QUOTES.filter((q) => q.category === activeCategory);
    return filtered.map((q) => ({ s: q.tvSymbol, d: q.symbol }));
  }, [activeCategory]);

  const activeTabTitle =
    categoryTabs.find((tab) => tab.key === activeCategory)?.label ||
    t.hero.quotesPanel.tabAll;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.height = "100%";
    widgetDiv.style.width = "100%";
    container.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      colorTheme: theme,
      dateRange: "1D",
      showChart: false,
      locale: lang,
      width: "100%",
      height: "440",
      largeChartUrl: "",
      isTransparent: true,
      showSymbolLogo: true,
      showFloatingTooltip: false,
      tabs: [
        {
          title: activeTabTitle,
          symbols: activeSymbols,
        },
      ],
    });
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [theme, lang, activeTabTitle, activeSymbols, refreshKey]);

  const quickItems = MARKET_QUOTES.filter((q) =>
    QUICK_SYMBOLS.includes(q.tvSymbol)
  );

  return (
    <>
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/88 dark:bg-[#0F141F]/84 p-3.5 sm:p-5 backdrop-blur-md shadow-2xl">
        {/* Верхние вкладки над котировками: Календарь + Калькулятор лота (белый текст в жёлто-оранжевом прямоугольнике с круглыми углами) */}
        <div className="mb-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setIsCalendarOpen(true)}
            className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-amber-300/60 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#EA580C] px-3 font-heading text-xs sm:text-sm font-bold text-white shadow-[0_6px_18px_rgba(245,158,11,0.3)] hover:brightness-110 hover:-translate-y-0.5 transition-all cursor-pointer [text-shadow:0_1px_2px_rgba(0,0,0,0.3)]"
          >
            <CalendarDays className="h-4 w-4 shrink-0 text-white" />
            <span className="truncate">{t.hero.quotesPanel.calendarBtn}</span>
          </button>

          <a
            href={siteConfig.products.tradeSizeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-amber-300/60 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#EA580C] px-3 font-heading text-xs sm:text-sm font-bold text-white shadow-[0_6px_18px_rgba(245,158,11,0.3)] hover:brightness-110 hover:-translate-y-0.5 transition-all [text-shadow:0_1px_2px_rgba(0,0,0,0.3)]"
          >
            <Calculator className="h-4 w-4 shrink-0 text-white" />
            <span className="truncate">{t.hero.quotesPanel.calculatorBtn}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/90" />
          </a>
        </div>

        {/* Шапка терминала котировок */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-amber-700 dark:text-[#D4AF37]">
              <LineChart className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {t.hero.quotesPanel.title}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                  <Activity className="h-3 w-3 animate-pulse" />
                  <span>LIVE • {t.hero.quotesPanel.liveBadge}</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {t.hero.quotesPanel.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleManualRefresh}
              title={t.hero.quotesPanel.liveBadge}
              aria-label="Refresh quotes"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-300/80 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </button>
            <a
              href="#live-chart"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1.5 text-[11px] font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition shrink-0"
            >
              <span>{t.hero.quotesPanel.viewChart}</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Категории котировок: Все, Forex, Crypto, Акции — белые прямоугольники с чёрным текстом (читаемы в обеих темах) */}
        <div
          role="tablist"
          aria-label={t.hero.quotesPanel.title}
          className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        >
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.key)}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 font-heading text-[11px] sm:text-xs transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#07090E] border-2 border-[#F59E0B] font-extrabold shadow-[0_4px_12px_rgba(245,158,11,0.28)]"
                    : "bg-white/95 text-[#0F172A] border border-slate-300 dark:border-white/80 font-bold hover:bg-amber-50 hover:border-amber-400 shadow-sm"
                }`}
              >
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
                )}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Официальный виджет TradingView Market Overview */}
        <div className="mt-3 h-[440px] w-full overflow-hidden rounded-xl">
          <div
            ref={containerRef}
            className="tradingview-widget-container h-full w-full"
          />
        </div>

        {/* Быстрый переход на интерактивный график на сайте */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-200/80 dark:border-white/10 pt-3">
          {quickItems.map((q) => (
            <button
              key={q.tvSymbol}
              type="button"
              onClick={() => {
                onSelectChartSymbol?.(q.tvSymbol);
                document
                  .getElementById("live-chart")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-100/85 dark:bg-[#07090E]/80 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
            >
              <LineChart className="h-3 w-3 text-[#D4AF37]" />
              <span>{q.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Отдельное окно Экономического календаря в реальном времени */}
      <EconomicCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
      />
    </>
  );
}
