"use client";

import React, { useEffect, useRef, useState } from "react";
import { LineChart, ExternalLink, Activity } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT, MARKET_QUOTES } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";

interface TradingViewTerminalProps {
  selectedSymbol: string;
  onSelectSymbol: (tvSymbol: string) => void;
}

export default function TradingViewTerminal({
  selectedSymbol,
  onSelectSymbol,
}: TradingViewTerminalProps) {
  const { lang, theme } = useAppSettings();
  const t = getT(lang);

  const tickerContainerRef = useRef<HTMLDivElement | null>(null);
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const hiddenAtRef = useRef<number | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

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

  const activeQuote =
    MARKET_QUOTES.find((q) => q.tvSymbol === selectedSymbol) || MARKET_QUOTES[0];

  // 1. Виджет бегущей строки котировок TradingView в реальном времени
  useEffect(() => {
    const container = tickerContainerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    container.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: MARKET_QUOTES.map((q) => ({
        proName: q.tvSymbol,
        title: q.symbol,
      })),
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: theme,
      locale: lang,
    });
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [theme, lang, refreshKey]);

  // 2. Интерактивный живой график TradingView Advanced Chart в реальном времени
  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.style.height = "100%";
    widgetDiv.style.width = "100%";
    container.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: activeQuote.tvSymbol,
      interval: "60",
      timezone: "Etc/UTC",
      theme,
      style: "1",
      locale: lang,
      allow_symbol_change: true,
      calendar: false,
      hide_side_toolbar: false,
      withdateranges: true,
      support_host: "https://www.tradingview.com",
    });
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [activeQuote.tvSymbol, theme, lang, refreshKey]);

  return (
    <section
      id="live-chart"
      className="relative overflow-hidden bg-transparent py-10 sm:py-16 border-b border-slate-200/70 dark:border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Живая лента котировок TradingView Ticker Tape */}
        <RevealOnScroll>
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/78 backdrop-blur-md shadow-lg">
            <div
              ref={tickerContainerRef}
              className="tradingview-widget-container w-full min-h-[46px]"
            />
          </div>
        </RevealOnScroll>

        {/* Интерактивный график TradingView в реальном времени */}
        <RevealOnScroll delay={0.08}>
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/12 bg-white/82 dark:bg-[#0F141F]/78 p-4 sm:p-6 lg:p-8 backdrop-blur-md shadow-2xl">
            {/* Заголовок и статус */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200/80 dark:border-white/10 pb-5">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1 font-mono text-[11px] font-bold text-amber-700 dark:text-[#D4AF37]">
                    <LineChart className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.liveCharts.badge}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                    <Activity className="h-3 w-3 animate-pulse" />
                    <span>{t.liveCharts.liveStatus}</span>
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {t.liveCharts.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {t.liveCharts.subtitle}
                </p>
              </div>

              <a
                href={activeQuote.tvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-4 text-xs sm:text-sm font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition"
              >
                <span>
                  {t.liveCharts.openFullChart} ({activeQuote.symbol})
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>

            {/* Переключатель инструментов (5 Forex + 5 Crypto + 6 US Stocks) */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.liveCharts.selectPairLabel}
              </span>
              {MARKET_QUOTES.map((q) => {
                const isActive = q.tvSymbol === activeQuote.tvSymbol;
                return (
                  <button
                    key={q.tvSymbol}
                    type="button"
                    onClick={() => onSelectSymbol(q.tvSymbol)}
                    className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition cursor-pointer border ${
                      isActive
                        ? "border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#F5B041] text-[#07090E] shadow-md"
                        : "border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#07090E]/80 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/50 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {q.symbol}
                  </button>
                );
              })}
            </div>

            {/* Контейнер живого графика TradingView */}
            <div className="mt-5 h-[420px] sm:h-[500px] lg:h-[550px] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#07090E]">
              <div
                ref={chartContainerRef}
                className="tradingview-widget-container h-full w-full"
              />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
