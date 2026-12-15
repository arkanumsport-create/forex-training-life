"use client";

import React, { useEffect, useRef } from "react";
import { LineChart, Activity, ArrowDownRight } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT, MARKET_QUOTES } from "@/config/translations";

const QUICK_SYMBOLS = [
  "OANDA:XAUUSD",
  "FX:EURUSD",
  "FX:GBPUSD",
  "BINANCE:BTCUSDT",
  "BINANCE:ETHUSDT",
];

export default function MarketQuotesPanel({
  onSelectChartSymbol,
}: {
  onSelectChartSymbol?: (tvSymbol: string) => void;
}) {
  const { lang, theme } = useAppSettings();
  const t = getT(lang);
  const containerRef = useRef<HTMLDivElement | null>(null);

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
      height: "460",
      largeChartUrl: "",
      isTransparent: true,
      showSymbolLogo: true,
      showFloatingTooltip: false,
      tabs: [
        {
          title: t.hero.quotesPanel.tabAll,
          symbols: MARKET_QUOTES.map((q) => ({ s: q.tvSymbol, d: q.symbol })),
        },
        {
          title: t.hero.quotesPanel.tabForex,
          symbols: MARKET_QUOTES.filter((q) => q.category === "forex").map((q) => ({
            s: q.tvSymbol,
            d: q.symbol,
          })),
        },
        {
          title: t.hero.quotesPanel.tabCrypto,
          symbols: MARKET_QUOTES.filter((q) => q.category === "crypto").map((q) => ({
            s: q.tvSymbol,
            d: q.symbol,
          })),
        },
      ],
    });
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [theme, lang, t.hero.quotesPanel.tabAll, t.hero.quotesPanel.tabForex, t.hero.quotesPanel.tabCrypto]);

  const quickItems = MARKET_QUOTES.filter((q) =>
    QUICK_SYMBOLS.includes(q.tvSymbol)
  );

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/84 dark:bg-[#0F141F]/80 p-3.5 sm:p-5 backdrop-blur-md shadow-2xl">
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

        <a
          href="#live-chart"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1.5 text-[11px] font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition shrink-0"
        >
          <span>{t.hero.quotesPanel.viewChart}</span>
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Официальный виджет TradingView Market Overview (реальные котировки в реальном времени) */}
      <div className="mt-3 h-[460px] w-full overflow-hidden rounded-xl">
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
  );
}
