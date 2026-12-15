"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  WifiOff,
  RefreshCw,
} from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT, MARKET_QUOTES, MarketQuote } from "@/config/translations";

type FeedState = "loading" | "live" | "delayed" | "unavailable";

interface LiveQuoteRow extends MarketQuote {
  numericPrice: number | null;
  decimals: number;
  changePctNum: number | null;
  sparkline: number[];
  flash: "up" | "down" | null;
  hasLiveFeed: boolean;
}

function getDecimals(priceStr: string): number {
  const clean = priceStr.replace(/,/g, "");
  const parts = clean.split(".");
  return parts[1] ? parts[1].length : 2;
}

function formatPrice(num: number, decimals: number): string {
  return num.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function SparklineSvg({
  points,
  isPositive,
  symbol,
}: {
  points: number[];
  isPositive: boolean;
  symbol: string;
}) {
  if (points.length < 2) {
    return (
      <div className="hidden sm:flex h-6 w-16 items-center justify-center text-[10px] font-mono text-slate-400 dark:text-slate-600">
        —
      </div>
    );
  }

  const width = 64;
  const height = 24;
  const pad = 2;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;

  const coords = points.map((v, i) => {
    const x = pad + (i / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((v - min) / span) * (height - pad * 2);
    return { x, y };
  });

  const linePath = coords
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${height} L${coords[0].x.toFixed(1)},${height} Z`;
  const strokeColor = isPositive ? "#00E676" : "#FF3D57";
  const gradId = `sp-${symbol.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="hidden sm:block h-6 w-16 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BINANCE_SYMBOLS: Record<string, string> = {
  "XAU/USD": "PAXGUSDT",
  "BTC/USDT": "BTCUSDT",
  "ETH/USDT": "ETHUSDT",
  "SOL/USDT": "SOLUSDT",
  "XRP/USDT": "XRPUSDT",
  "BNB/USDT": "BNBUSDT",
};

export default function MarketQuotesPanel({
  onSelectChartSymbol,
}: {
  onSelectChartSymbol?: (tvSymbol: string) => void;
}) {
  const { lang } = useAppSettings();
  const t = getT(lang);

  const [quoteFilter, setQuoteFilter] = useState<"all" | "forex" | "crypto">("all");
  const [cryptoFeed, setCryptoFeed] = useState<FeedState>("loading");
  const [forexFeed, setForexFeed] = useState<FeedState>("loading");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const hasLoadedOnceRef = useRef({ crypto: false, forex: false });

  const [quotes, setQuotes] = useState<LiveQuoteRow[]>(() =>
    MARKET_QUOTES.map((q) => ({
      ...q,
      numericPrice: null,
      decimals: getDecimals(q.price),
      changePctNum: null,
      sparkline: [],
      flash: null,
      hasLiveFeed: false,
    }))
  );

  const fetchRealMarketData = async () => {
    setIsRefreshing(true);
    const updates: Record<
      string,
      { price: number; changePct?: number; sparkline?: number[] }
    > = {};

    let binanceOk = false;
    let forexOk = false;

    // 1. Реальные котировки Binance (Crypto + PAXG как индекс спотового золота) + 24ч Klines для Sparkline
    try {
      const symbolList = Object.values(BINANCE_SYMBOLS);
      const encoded = encodeURIComponent(JSON.stringify(symbolList));
      const tickerRes = await fetch(
        `https://api.binance.com/api/v3/ticker/24hr?symbols=${encoded}`,
        { cache: "no-store" }
      );
      if (tickerRes.ok) {
        const data = await tickerRes.json();
        if (Array.isArray(data) && data.length > 0) {
          binanceOk = true;
          hasLoadedOnceRef.current.crypto = true;
          for (const item of data) {
            const p = parseFloat(item.lastPrice);
            const pct = parseFloat(item.priceChangePercent);
            const matchedEntry = Object.entries(BINANCE_SYMBOLS).find(
              ([, binSym]) => binSym === item.symbol
            );
            if (matchedEntry && !Number.isNaN(p) && p > 0) {
              updates[matchedEntry[0]] = {
                price: p,
                changePct: Number.isNaN(pct) ? undefined : pct,
              };
            }
          }
        }
      }

      // Получаем реальные 24 часовые свечи для мини-графиков Sparkline
      const klinePairs = await Promise.all(
        Object.entries(BINANCE_SYMBOLS).map(async ([displaySym, binSym]) => {
          try {
            const kr = await fetch(
              `https://api.binance.com/api/v3/klines?symbol=${binSym}&interval=1h&limit=24`,
              { cache: "no-store" }
            );
            if (!kr.ok) return [displaySym, [] as number[]] as const;
            const kdata = await kr.json();
            if (!Array.isArray(kdata)) return [displaySym, [] as number[]] as const;
            const closes = kdata
              .map((row: unknown[]) => parseFloat(String(row[4])))
              .filter((v: number) => !Number.isNaN(v));
            return [displaySym, closes] as const;
          } catch {
            return [displaySym, [] as number[]] as const;
          }
        })
      );

      for (const [displaySym, closes] of klinePairs) {
        if (closes.length >= 2 && updates[displaySym]) {
          updates[displaySym].sparkline = closes;
        }
      }
    } catch {
      binanceOk = false;
    }

    // 2. Реальные справочные курсы Forex (open.er-api.com + 14-дневный ряд Frankfurter для Sparkline и % изменения)
    try {
      const fxRes = await fetch("https://open.er-api.com/v6/latest/USD", {
        cache: "no-store",
      });
      if (fxRes.ok) {
        const fxData = await fxRes.json();
        const r = fxData?.rates;
        if (r && r.EUR && r.GBP && r.JPY && r.CHF) {
          forexOk = true;
          hasLoadedOnceRef.current.forex = true;
          updates["EUR/USD"] = { price: 1 / r.EUR };
          updates["GBP/USD"] = { price: 1 / r.GBP };
          updates["USD/JPY"] = { price: r.JPY };
          updates["USD/CHF"] = { price: r.CHF };
        }
      }

      const endDate = new Date();
      const startDate = new Date(endDate.getTime() - 18 * 86400 * 1000);
      const fmt = (d: Date) => d.toISOString().slice(0, 10);
      const frankRes = await fetch(
        `https://api.frankfurter.app/${fmt(startDate)}..${fmt(endDate)}?from=USD&to=EUR,GBP,JPY,CHF`,
        { cache: "no-store" }
      );
      if (frankRes.ok) {
        const frankData = await frankRes.json();
        const ratesByDate = frankData?.rates as
          | Record<string, Record<string, number>>
          | undefined;
        if (ratesByDate) {
          const sortedDates = Object.keys(ratesByDate).sort();
          const series: Record<string, number[]> = {
            "EUR/USD": [],
            "GBP/USD": [],
            "USD/JPY": [],
            "USD/CHF": [],
          };
          for (const dt of sortedDates) {
            const row = ratesByDate[dt];
            if (row?.EUR) series["EUR/USD"].push(1 / row.EUR);
            if (row?.GBP) series["GBP/USD"].push(1 / row.GBP);
            if (row?.JPY) series["USD/JPY"].push(row.JPY);
            if (row?.CHF) series["USD/CHF"].push(row.CHF);
          }

          for (const [pair, arr] of Object.entries(series)) {
            if (arr.length >= 2) {
              const prev = arr[arr.length - 2];
              const last = arr[arr.length - 1];
              const dailyPct = prev > 0 ? ((last - prev) / prev) * 100 : undefined;
              if (!updates[pair]) {
                forexOk = true;
                hasLoadedOnceRef.current.forex = true;
                updates[pair] = { price: last };
              }
              updates[pair].sparkline = arr;
              if (dailyPct !== undefined) {
                updates[pair].changePct = dailyPct;
              }
            }
          }
        }
      }
    } catch {
      forexOk = false;
    }

    setCryptoFeed(
      binanceOk
        ? "live"
        : hasLoadedOnceRef.current.crypto
        ? "delayed"
        : "unavailable"
    );
    setForexFeed(
      forexOk
        ? "live"
        : hasLoadedOnceRef.current.forex
        ? "delayed"
        : "unavailable"
    );

    if (binanceOk || forexOk) {
      const now = new Date();
      setLastUpdated(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }

    if (Object.keys(updates).length > 0) {
      setQuotes((prev) =>
        prev.map((q) => {
          const upd = updates[q.symbol];
          if (!upd) return { ...q, flash: null };
          const prevNum = q.numericPrice;
          const nextNum = upd.price;
          const changed = prevNum !== null && Math.abs(nextNum - prevNum) > 1e-8;
          const flashDir: "up" | "down" | null = changed
            ? nextNum >= prevNum
              ? "up"
              : "down"
            : null;
          const pct = upd.changePct ?? q.changePctNum;
          const formattedPct =
            pct !== null && !Number.isNaN(pct)
              ? `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`
              : "—";
          return {
            ...q,
            numericPrice: nextNum,
            price: formatPrice(nextNum, q.decimals),
            changePctNum: pct ?? null,
            change: formattedPct,
            isPositive: pct !== null && !Number.isNaN(pct) ? pct >= 0 : true,
            sparkline:
              upd.sparkline && upd.sparkline.length >= 2
                ? upd.sparkline
                : q.sparkline,
            flash: flashDir,
            hasLiveFeed: true,
          };
        })
      );
    }

    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchRealMarketData();
    const poll = setInterval(fetchRealMarketData, 30_000);
    return () => clearInterval(poll);
  }, []);

  const filteredQuotes = quotes.filter((q) =>
    quoteFilter === "all" ? true : q.category === quoteFilter
  );

  const forexRows = quotes.filter((q) => q.category === "forex" && q.hasLiveFeed);
  const cryptoRows = quotes.filter((q) => q.category === "crypto" && q.hasLiveFeed);
  const forexUp = forexRows.filter((q) => q.isPositive).length;
  const cryptoUp = cryptoRows.filter((q) => q.isPositive).length;

  const overallState: FeedState =
    cryptoFeed === "loading" && forexFeed === "loading"
      ? "loading"
      : cryptoFeed === "live" && forexFeed === "live"
      ? "live"
      : cryptoFeed === "unavailable" && forexFeed === "unavailable"
      ? "unavailable"
      : "delayed";

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/82 dark:bg-[#0F141F]/78 p-3.5 sm:p-5 backdrop-blur-md shadow-2xl">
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
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-[#38BDF8]">
                {t.hero.quotesPanel.liveBadge}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {t.hero.quotesPanel.subtitle}
            </p>
          </div>
        </div>

        {/* Переключатель фильтров с плавным индикатором */}
        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#07090E] p-1 border border-slate-200 dark:border-white/10">
          {(
            [
              { key: "all", label: t.hero.quotesPanel.tabAll },
              { key: "forex", label: t.hero.quotesPanel.tabForex },
              { key: "crypto", label: t.hero.quotesPanel.tabCrypto },
            ] as const
          ).map((tab) => {
            const active = quoteFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setQuoteFilter(tab.key)}
                className={`relative rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  active
                    ? "text-[#07090E]"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="quotes-filter-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F5B041] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Статус свежести данных + компактный Market Overview (Forex / Crypto) */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-white/8 bg-slate-50/90 dark:bg-[#07090E]/80 px-3 py-2 text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          {overallState === "live" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-[#00E676]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#00E676]" />
              <span>{t.hero.quotesPanel.statusLive}</span>
              {lastUpdated && (
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  ({t.hero.quotesPanel.updatedAtPrefix} {lastUpdated})
                </span>
              )}
            </span>
          )}
          {overallState === "loading" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
              <RefreshCw className="h-3 w-3 animate-spin text-[#D4AF37]" />
              <span>{t.hero.quotesPanel.loadingLabel}</span>
            </span>
          )}
          {overallState === "delayed" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-[#F5B041]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t.hero.quotesPanel.statusDelayed}</span>
            </span>
          )}
          {overallState === "unavailable" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700 dark:text-[#FF3D57]">
              <WifiOff className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t.hero.quotesPanel.statusUnavailable}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {forexRows.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-slate-600 dark:text-slate-400">
              <span className="text-amber-600 dark:text-[#D4AF37] font-bold">FX:</span>
              <span>
                {forexUp}/{forexRows.length} {t.hero.quotesPanel.advancingLabel}
              </span>
            </span>
          )}
          {cryptoRows.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-slate-600 dark:text-slate-400">
              <span className="text-sky-600 dark:text-[#38BDF8] font-bold">CR:</span>
              <span>
                {cryptoUp}/{cryptoRows.length} {t.hero.quotesPanel.advancingLabel}
              </span>
            </span>
          )}
          <button
            type="button"
            onClick={fetchRealMarketData}
            aria-label="Refresh quotes"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131926] text-slate-600 dark:text-slate-300 hover:border-[#D4AF37] transition cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin text-[#D4AF37]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Список инструментов */}
      <div className="mt-2.5 divide-y divide-slate-200/75 dark:divide-white/6 max-h-[430px] overflow-y-auto pr-0.5">
        {filteredQuotes.map((quote) => {
          const isFeedAvailable = quote.hasLiveFeed;
          const isPositive = quote.isPositive;

          return (
            <div
              key={quote.symbol}
              className={`group flex items-center justify-between gap-2 py-2.5 px-2 rounded-xl transition-colors duration-300 ${
                quote.flash === "up"
                  ? "bg-emerald-500/10 dark:bg-[#00E676]/10"
                  : quote.flash === "down"
                  ? "bg-rose-500/10 dark:bg-[#FF3D57]/10"
                  : "hover:bg-slate-100/80 dark:hover:bg-white/[0.03]"
              }`}
            >
              {/* Инструмент */}
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase border ${
                    quote.category === "forex"
                      ? "bg-[#D4AF37]/12 text-amber-700 dark:text-[#D4AF37] border-[#D4AF37]/30"
                      : "bg-sky-500/12 text-sky-700 dark:text-[#38BDF8] border-sky-500/30"
                  }`}
                >
                  {quote.category === "forex" ? "FX" : "CR"}
                </span>
                <div className="min-w-0">
                  <div
                    className={`font-mono text-xs sm:text-sm font-bold truncate ${
                      quote.isGold
                        ? "text-amber-700 dark:text-[#F5B041]"
                        : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {quote.symbol}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {quote.isGold && quote.hasLiveFeed ? "Gold • PAXG index" : quote.label}
                  </div>
                </div>
              </div>

              {/* Sparkline */}
              <SparklineSvg
                points={quote.sparkline}
                isPositive={isPositive}
                symbol={quote.symbol}
              />

              {/* Значение и % изменения (или честный статус недоступности) */}
              <div className="text-right shrink-0 min-w-[74px]">
                <div
                  className={`font-mono text-xs sm:text-sm font-bold transition-colors ${
                    !isFeedAvailable
                      ? "text-slate-400 dark:text-slate-500"
                      : quote.flash === "up"
                      ? "text-emerald-600 dark:text-[#00E676]"
                      : quote.flash === "down"
                      ? "text-rose-600 dark:text-[#FF3D57]"
                      : "text-slate-900 dark:text-slate-100"
                  }`}
                >
                  {isFeedAvailable ? quote.price : "—"}
                </div>

                <div className="mt-0.5 flex items-center justify-end gap-1 font-mono text-[10px] font-semibold">
                  {isFeedAvailable && quote.change !== "—" ? (
                    <>
                      {isPositive ? (
                        <ArrowUpRight className="h-3 w-3 text-emerald-600 dark:text-[#00E676]" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 text-rose-600 dark:text-[#FF3D57]" />
                      )}
                      <span
                        className={
                          isPositive
                            ? "text-emerald-600 dark:text-[#00E676]"
                            : "text-rose-600 dark:text-[#FF3D57]"
                        }
                      >
                        {quote.change}
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-400 dark:text-slate-500">TradingView</span>
                  )}
                </div>
              </div>

              {/* Кнопка выбора живого графика на сайте + переход на TradingView */}
              <div className="shrink-0 flex items-center gap-1">
                {onSelectChartSymbol ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectChartSymbol(quote.tvSymbol);
                      document
                        .getElementById("live-chart")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    title={t.hero.quotesPanel.viewChart}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition cursor-pointer"
                  >
                    <LineChart className="h-3 w-3 shrink-0" />
                    <span className="hidden xs:inline sm:inline">
                      {t.hero.quotesPanel.viewChart}
                    </span>
                  </button>
                ) : null}
                <a
                  href={quote.tvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t.hero.quotesPanel.openTradingView}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 dark:border-white/12 bg-white/80 dark:bg-[#131926] text-slate-600 dark:text-slate-300 hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition"
                >
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Нижнее примечание */}
      <div className="mt-3 border-t border-slate-200/80 dark:border-white/10 pt-2.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
        {t.hero.quotesPanel.footerNote}
      </div>
    </div>
  );
}
