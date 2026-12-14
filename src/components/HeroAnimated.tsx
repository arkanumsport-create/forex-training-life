"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  PlayCircle,
  ShieldCheck,
  BarChart3,
  Zap,
  LineChart,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT, MARKET_QUOTES, MarketQuote } from "@/config/translations";

interface LiveQuoteState extends MarketQuote {
  numericPrice: number;
  decimals: number;
  tickDir: "up" | "down";
  flash: "up" | "down" | null;
}

function parseInitialPrice(priceStr: string): { num: number; decimals: number } {
  const clean = priceStr.replace(/,/g, "");
  const parts = clean.split(".");
  return {
    num: parseFloat(clean) || 0,
    decimals: parts[1] ? parts[1].length : 2,
  };
}

function formatPrice(num: number, decimals: number): string {
  return num.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function HeroAnimated() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  const [quoteFilter, setQuoteFilter] = useState<"all" | "forex" | "crypto">("all");
  const [animCycle, setAnimCycle] = useState(0);

  const [quotes, setQuotes] = useState<LiveQuoteState[]>(() =>
    MARKET_QUOTES.map((q) => {
      const { num, decimals } = parseInitialPrice(q.price);
      return {
        ...q,
        numericPrice: num,
        decimals,
        tickDir: q.isPositive ? "up" : "down",
        flash: null,
      };
    })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimCycle((prev) => prev + 1);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Живые котировки с Binance и open.er-api.com + плавные тики
  useEffect(() => {
    let active = true;

    const fetchRealPrices = async () => {
      const updates: Record<string, { price: number; changePct?: number }> = {};

      try {
        const symbols = encodeURIComponent(
          JSON.stringify([
            "BTCUSDT",
            "ETHUSDT",
            "SOLUSDT",
            "XRPUSDT",
            "BNBUSDT",
            "PAXGUSDT",
          ])
        );
        const res = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${symbols}`
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            for (const item of data) {
              const p = parseFloat(item.lastPrice);
              const pct = parseFloat(item.priceChangePercent);
              if (!isNaN(p) && p > 0) {
                if (item.symbol === "PAXGUSDT") {
                  updates["XAU/USD"] = { price: p, changePct: pct };
                } else {
                  const key = item.symbol.replace("USDT", "/USDT");
                  updates[key] = { price: p, changePct: pct };
                }
              }
            }
          }
        }
      } catch {}

      try {
        const fxRes = await fetch("https://open.er-api.com/v6/latest/USD");
        if (fxRes.ok) {
          const fxData = await fxRes.json();
          const r = fxData?.rates;
          if (r) {
            if (r.EUR) updates["EUR/USD"] = { price: 1 / r.EUR };
            if (r.GBP) updates["GBP/USD"] = { price: 1 / r.GBP };
            if (r.JPY) updates["USD/JPY"] = { price: r.JPY };
            if (r.CHF) updates["USD/CHF"] = { price: r.CHF };
          }
        }
      } catch {}

      if (!active || Object.keys(updates).length === 0) return;

      setQuotes((prev) =>
        prev.map((q) => {
          const upd = updates[q.symbol];
          if (!upd) return q;
          const nextNum = upd.price;
          const dir: "up" | "down" = nextNum >= q.numericPrice ? "up" : "down";
          const nextPct =
            typeof upd.changePct === "number" && !isNaN(upd.changePct)
              ? `${upd.changePct >= 0 ? "+" : ""}${upd.changePct.toFixed(2)}%`
              : q.change;
          const nextIsPos =
            typeof upd.changePct === "number" && !isNaN(upd.changePct)
              ? upd.changePct >= 0
              : dir === "up";
          return {
            ...q,
            numericPrice: nextNum,
            price: formatPrice(nextNum, q.decimals),
            change: nextPct,
            isPositive: nextIsPos,
            tickDir: dir,
            flash: dir,
          };
        })
      );
    };

    fetchRealPrices();
    const realPoll = setInterval(fetchRealPrices, 12000);

    const liveTick = setInterval(() => {
      if (!active) return;
      setQuotes((prev) =>
        prev.map((q) => {
          if (Math.random() > 0.65) {
            return { ...q, flash: null };
          }
          const volatility = q.category === "crypto" ? 0.0007 : 0.00018;
          const delta = (Math.random() - 0.48) * q.numericPrice * volatility;
          const nextNum = Math.max(0.0001, q.numericPrice + delta);
          const dir: "up" | "down" = nextNum >= q.numericPrice ? "up" : "down";
          return {
            ...q,
            numericPrice: nextNum,
            price: formatPrice(nextNum, q.decimals),
            tickDir: dir,
            flash: dir,
          };
        })
      );
    }, 2400);

    return () => {
      active = false;
      clearInterval(realPoll);
      clearInterval(liveTick);
    };
  }, []);

  const filteredQuotes = quotes.filter((q) =>
    quoteFilter === "all" ? true : q.category === quoteFilter
  );

  const brandWords = t.hero.animatedTitle.split(" ");

  return (
    <section className="relative overflow-hidden bg-transparent border-b border-slate-200/70 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Левая колонка: Крупное название ForexTraining Life на английском + приветствие, слоган и кнопки */}
          <div className="lg:col-span-6 lg:pt-3 min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-amber-500/45 dark:border-[#F5B041]/40 bg-white/85 dark:bg-[#0B0E14]/80 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider text-amber-700 dark:text-[#F5B041] backdrop-blur-md shadow-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-[#00E676] animate-pulse" />
              <span className="truncate">{t.hero.badge}</span>
            </div>

            {/* Начало сайта: Крупное современное английское название ForexTraining Life */}
            <h1
              key={`brand-${animCycle}`}
              aria-label={t.hero.animatedTitle}
              className="mt-5 font-display font-black tracking-tight text-[clamp(2.2rem,8.5vw,4.35rem)] leading-[1.06] text-slate-900 dark:text-white dark:drop-shadow-[0_4px_22px_rgba(0,0,0,0.85)] break-words"
            >
              {brandWords.map((word, wordIdx) => {
                const isLife = word.toLowerCase().includes("life");
                return (
                  <span key={`${word}-${wordIdx}`} className="mr-3 inline-block">
                    {Array.from(word).map((char, charIdx) => {
                      const delay = (wordIdx * 7 + charIdx) * 0.03;
                      return (
                        <motion.span
                          key={`${char}-${charIdx}`}
                          initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.34,
                            delay,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={
                            isLife
                              ? "inline-block bg-gradient-to-r from-amber-500 via-[#F5B041] to-emerald-500 dark:from-[#F5B041] dark:via-[#FFD166] dark:to-[#00E676] bg-clip-text text-transparent"
                              : "inline-block"
                          }
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            {/* Локализованное приветствие и слоган */}
            <p className="mt-3 font-display text-lg sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
              {t.hero.welcomeLine}
            </p>
            <p className="mt-1.5 text-base sm:text-xl font-extrabold text-amber-600 dark:text-[#F5B041]">
              {t.hero.slogan}
            </p>

            {/* Описание проекта */}
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {t.hero.subtitle}
            </p>

            {/* Целевые кнопки CTA */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={siteConfig.socials.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#F5B041] via-[#cbe05a] to-[#00E676] px-6 py-4 text-sm sm:text-base font-extrabold text-[#0B0E14] shadow-[0_0_28px_rgba(245,176,65,0.3)] hover:opacity-95 transition"
              >
                <Send className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#market-review"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 dark:border-white/25 bg-white/85 dark:bg-[#0B0E14]/75 px-6 py-4 text-sm sm:text-base font-bold text-slate-900 dark:text-white backdrop-blur-md hover:border-amber-500 dark:hover:border-[#F5B041] hover:text-amber-600 dark:hover:text-[#F5B041] transition shadow-sm"
              >
                <PlayCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-[#F5B041]" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* 3 ключевых блока преимуществ */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {t.hero.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/88 dark:bg-[#0B0E14]/78 p-3.5 backdrop-blur-md shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {idx === 0 && (
                      <BarChart3 className="h-4 w-4 shrink-0 text-amber-600 dark:text-[#F5B041]" />
                    )}
                    {idx === 1 && (
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00E676]" />
                    )}
                    {idx === 2 && (
                      <Zap className="h-4 w-4 shrink-0 text-amber-600 dark:text-[#F5B041]" />
                    )}
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Правая колонка: 10 живых обновляемых котировок со ссылками TradingView */}
          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-[#111622]/85 p-3.5 sm:p-5 backdrop-blur-xl shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 dark:bg-[#F5B041]/15 border border-amber-500/30 dark:border-[#F5B041]/40 text-amber-600 dark:text-[#F5B041]">
                    <LineChart className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                        {t.hero.quotesPanel.title}
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#00E676] animate-ping" />
                        LIVE • {t.hero.quotesPanel.liveBadge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {t.hero.quotesPanel.subtitle}
                    </p>
                  </div>
                </div>

                {/* Фильтры: Все (10) / Forex (5) / Crypto (5) */}
                <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#0B0E14] p-1 border border-slate-200 dark:border-white/10">
                  {(
                    [
                      { key: "all", label: t.hero.quotesPanel.tabAll },
                      { key: "forex", label: t.hero.quotesPanel.tabForex },
                      { key: "crypto", label: t.hero.quotesPanel.tabCrypto },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setQuoteFilter(tab.key)}
                      className={`rounded-lg px-2 sm:px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        quoteFilter === tab.key
                          ? "bg-amber-500 dark:bg-[#F5B041] text-white dark:text-[#0B0E14] shadow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 divide-y divide-slate-200/80 dark:divide-white/5 max-h-[450px] overflow-y-auto pr-0.5">
                {filteredQuotes.map((quote) => {
                  const isUp = quote.tickDir === "up";
                  return (
                    <div
                      key={quote.symbol}
                      className={`group flex items-center justify-between gap-2 py-2.5 px-1.5 sm:px-2 rounded-xl transition-colors duration-300 ${
                        quote.flash === "up"
                          ? "bg-emerald-500/10 dark:bg-[#00E676]/10"
                          : quote.flash === "down"
                          ? "bg-rose-500/10 dark:bg-[#FF3D57]/10"
                          : "hover:bg-slate-100/90 dark:hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase ${
                            quote.category === "forex"
                              ? "bg-amber-500/15 text-amber-700 dark:text-[#F5B041] border border-amber-500/30"
                              : "bg-sky-500/15 text-sky-700 dark:text-sky-400 border border-sky-500/30"
                          }`}
                        >
                          {quote.category === "forex" ? "FX" : "CR"}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-mono text-xs sm:text-sm font-extrabold truncate ${
                              quote.isGold
                                ? "text-amber-600 dark:text-[#F5B041]"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {quote.symbol}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {quote.label}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className={`font-mono text-xs sm:text-sm font-extrabold transition-colors duration-300 ${
                            quote.flash === "up"
                              ? "text-emerald-600 dark:text-[#00E676]"
                              : quote.flash === "down"
                              ? "text-rose-600 dark:text-[#FF3D57]"
                              : "text-slate-900 dark:text-slate-100"
                          }`}
                        >
                          {quote.price}
                        </div>

                        <div className="mt-0.5 flex items-center justify-end gap-0.5 sm:gap-1 font-mono text-[10px] font-bold">
                          <motion.span
                            key={`${quote.symbol}-${quote.price}`}
                            animate={{
                              y: isUp ? [2, -2, 0] : [-2, 2, 0],
                            }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              repeatType: "mirror",
                              ease: "easeInOut",
                            }}
                            className={`inline-flex items-center ${
                              isUp
                                ? "text-emerald-600 dark:text-[#00E676]"
                                : "text-rose-600 dark:text-[#FF3D57]"
                            }`}
                          >
                            {isUp ? (
                              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.6]" />
                            ) : (
                              <ArrowDownRight className="h-3.5 w-3.5 stroke-[2.6]" />
                            )}
                          </motion.span>
                          <span
                            className={
                              isUp
                                ? "text-emerald-600 dark:text-[#00E676]"
                                : "text-rose-600 dark:text-[#FF3D57]"
                            }
                          >
                            {isUp ? "▲" : "▼"} {quote.change}
                          </span>
                        </div>
                      </div>

                      <a
                        href={quote.tvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-amber-500/40 dark:border-[#F5B041]/40 bg-amber-500/10 dark:bg-[#F5B041]/10 px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold text-amber-700 dark:text-[#F5B041] hover:bg-amber-500 hover:text-white dark:hover:bg-[#F5B041] dark:hover:text-[#0B0E14] transition"
                      >
                        <span className="hidden xs:inline sm:inline">
                          {t.hero.quotesPanel.viewChart}
                        </span>
                        <span className="xs:hidden sm:hidden">Chart</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-slate-200 dark:border-white/10 pt-2.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
                {t.hero.quotesPanel.footerNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
