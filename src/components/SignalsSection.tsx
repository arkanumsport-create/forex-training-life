"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Target,
  Copy,
  ShieldCheck,
  Cpu,
  Clock,
  Wallet,
  Lock,
  Activity,
  RefreshCw,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import { AnimatedMetricValue } from "@/components/AnimatedCounter";
import CopyTradingLiveModal from "@/components/CopyTradingLiveModal";

export default function SignalsSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);
  const [previewNonce, setPreviewNonce] = useState<string>("live");
  const [isPreviewRefreshing, setIsPreviewRefreshing] = useState(false);

  const widgetUrl = siteConfig.socials.copyTradingWidgetUrl?.trim() || "";
  const liveModalT = t.services.copyTrading.liveModal;
  const previewSrc = widgetUrl
    ? `${widgetUrl}${widgetUrl.includes("?") ? "&" : "?"}t=${previewNonce}`
    : "";

  const handlePreviewRefresh = () => {
    setIsPreviewRefreshing(true);
    setPreviewNonce(String(Date.now()));
    window.setTimeout(() => setIsPreviewRefreshing(false), 650);
  };

  const buySample = siteConfig.services.signals.sampleSignal;
  const sellSample = t.services.signals.sellSample;
  const isBuy = side === "buy";

  const copyTradingHref =
    siteConfig.socials.copyTradingExternalUrl ||
    siteConfig.socials.telegramCopyTrading.url;

  const activeData = isBuy
    ? {
        pair: buySample.pair,
        direction: "BUY",
        directionBadge: buySample.direction,
        entry: buySample.entry,
        stopLoss: buySample.stopLoss,
        takeProfit: buySample.takeProfit1,
        trailingStop: `${buySample.takeProfit2} / Trailing`,
        riskReward: buySample.riskReward,
        time: t.services.signals.sample.time,
        comment: t.services.signals.sample.comment,
        status: t.services.signals.sample.status,
      }
    : {
        pair: sellSample.pair,
        direction: "SELL",
        directionBadge: sellSample.direction,
        entry: sellSample.entry,
        stopLoss: sellSample.stopLoss,
        takeProfit: sellSample.takeProfit,
        trailingStop: sellSample.trailingStop,
        riskReward: sellSample.riskReward,
        time: sellSample.time,
        comment: sellSample.comment,
        status: sellSample.status,
      };

  return (
    <div className="mt-8 space-y-8">
      {/* Блок 1: Торговый терминал Telegram-сигналов (ссылка на Telegram-канал @InfoForexTrainingLife) */}
      <div id="signals">
        <RevealOnScroll variant="module-open">
          <div className="rounded-3xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-[#00E676]">
                      <Send className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.services.signals.tag}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-sky-600 dark:text-[#38BDF8]">
                      {siteConfig.socials.telegram.handle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {t.services.signals.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.services.signals.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {t.services.signals.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-[#00E676] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-[#F5B041]">
                      <Lock className="h-4 w-4 shrink-0" />
                      <span>{t.services.signals.privateChannelTitle}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {t.services.signals.privateChannelNote}
                    </p>
                  </div>
                </div>

                <a
                  href={siteConfig.socials.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E676] to-[#38BDF8] px-5 text-sm font-bold text-[#07090E] shadow-lg hover:brightness-105 transition"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{t.services.signals.ctaLabel}</span>
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-slate-50/90 dark:bg-[#07090E]/90 p-4 sm:p-6 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={assetPath("/logo.png")}
                        alt="Telegram Channel"
                        className="h-9 w-9 shrink-0 rounded-full border border-[#D4AF37]/60 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {t.services.signals.sample.channelName}
                          </span>
                          <span className="rounded bg-[#D4AF37]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-[#D4AF37]">
                            {t.services.signals.formatPreviewBadge}
                          </span>
                        </div>
                        <div className="text-[11px] text-sky-600 dark:text-[#38BDF8] truncate">
                          {buySample.handle} • {activeData.time}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center rounded-xl bg-slate-200/80 dark:bg-[#0F141F] p-1 border border-slate-300/60 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setSide("buy")}
                        className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                          isBuy
                            ? "text-[#07090E]"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {isBuy && (
                          <motion.span
                            layoutId="signal-side-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-[#00E676]"
                          />
                        )}
                        <span className="relative z-10">{t.services.signals.buyTab}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSide("sell")}
                        className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                          !isBuy
                            ? "text-white"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {!isBuy && (
                          <motion.span
                            layoutId="signal-side-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-[#FF3D57]"
                          />
                        )}
                        <span className="relative z-10">{t.services.signals.sellTab}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                          isBuy
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-[#00E676] border border-emerald-500/35"
                            : "bg-rose-500/15 text-rose-700 dark:text-[#FF3D57] border border-rose-500/35"
                        }`}
                      >
                        {isBuy ? (
                          <TrendingUp className="h-3.5 w-3.5" />
                        ) : (
                          <TrendingDown className="h-3.5 w-3.5" />
                        )}
                        <span>{activeData.directionBadge}</span>
                      </span>
                      <span className="font-mono text-base sm:text-lg font-bold text-amber-700 dark:text-[#F5B041]">
                        {activeData.pair}
                      </span>
                    </div>

                    <div className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F141F] px-3 py-1 font-mono text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Risk/Reward: </span>
                      <strong className="text-slate-900 dark:text-white">
                        {activeData.riskReward}
                      </strong>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 font-mono text-xs">
                    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F141F] p-3">
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                        ENTRY
                      </span>
                      <span className="mt-1 block font-bold text-slate-900 dark:text-white">
                        {activeData.entry}
                      </span>
                    </div>

                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
                      <span className="flex items-center gap-1 text-[10px] text-rose-700 dark:text-[#FF3D57]">
                        <ShieldAlert className="h-3 w-3 shrink-0" />
                        <span>STOP LOSS</span>
                      </span>
                      <span className="mt-1 block font-bold text-rose-700 dark:text-[#FF3D57]">
                        {activeData.stopLoss}
                      </span>
                    </div>

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                      <span className="flex items-center gap-1 text-[10px] text-emerald-700 dark:text-[#00E676]">
                        <Target className="h-3 w-3 shrink-0" />
                        <span>TAKE PROFIT</span>
                      </span>
                      <span className="mt-1 block font-bold text-emerald-700 dark:text-[#00E676]">
                        {activeData.takeProfit}
                      </span>
                    </div>

                    <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-3">
                      <span className="flex items-center gap-1 text-[10px] text-sky-700 dark:text-[#38BDF8]">
                        <Target className="h-3 w-3 shrink-0" />
                        <span>{t.services.signals.trailingStopLabel}</span>
                      </span>
                      <span className="mt-1 block font-bold text-sky-700 dark:text-[#38BDF8] truncate">
                        {activeData.trailingStop}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div className="w-1/4 bg-[#FF3D57]" />
                      <div className="w-3/4 bg-gradient-to-r from-[#D4AF37] to-[#00E676]" />
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-200/80 dark:border-white/8 bg-white dark:bg-[#0F141F] p-3.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.services.signals.scenarioLabel}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeData.comment}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:text-[#00E676]">
                    <span>{t.services.signals.statusLabel}:</span>
                    <span className="text-right">{activeData.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Блок 2: Копи-трейдинг (история алгоритма сообщества + Telegram @kealem777) */}
      <div id="copy-trading">
        <RevealOnScroll variant="module-open" delay={0.08}>
          <div className="rounded-3xl border border-sky-500/35 bg-white/80 dark:bg-[#0F141F]/74 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/12 px-3 py-1 text-xs font-bold text-sky-700 dark:text-[#38BDF8]">
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.services.copyTrading.tag}</span>
                  </span>
                  <span className="rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-700 dark:text-[#D4AF37]">
                    <AnimatedMetricValue value="H4 & H1 • 24/7" />
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {t.services.copyTrading.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {t.services.copyTrading.subtitle}
                </p>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.services.copyTrading.story}
                </p>
              </div>

              {/* Кнопки действий: Telegram @kealem777 сверху и зелёная кнопка «Торговля в реальном времени» под ней */}
              <div className="flex flex-col sm:flex-row lg:flex-col shrink-0 gap-2.5 lg:w-80">
                <a
                  href={copyTradingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-sky-500/50 bg-sky-500/15 px-5 text-xs sm:text-sm font-bold text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500 hover:text-[#07090E] transition"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>
                    {t.services.copyTrading.ctaLabel} ({siteConfig.socials.telegramCopyTrading.handle})
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsLiveModalOpen(true)}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E676] to-[#10B981] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-[0_10px_28px_rgba(0,230,118,0.22)] hover:brightness-105 transition cursor-pointer"
                >
                  <Activity className="h-4 w-4 shrink-0" />
                  <span>{t.services.copyTrading.liveBtnLabel}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.services.copyTrading.points.map((pt, idx) => (
                <RevealOnScroll key={pt.title} variant="scale" delay={idx * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/85 dark:bg-[#07090E]/70 p-4 hover:border-sky-400/50 transition">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {idx === 0 && <Cpu className="h-4 w-4 text-amber-600 dark:text-[#D4AF37] shrink-0" />}
                      {idx === 1 && <Clock className="h-4 w-4 text-sky-600 dark:text-[#38BDF8] shrink-0" />}
                      {idx === 2 && <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-[#00E676] shrink-0" />}
                      {idx === 3 && <Wallet className="h-4 w-4 text-sky-600 dark:text-[#38BDF8] shrink-0" />}
                      <span>
                        <AnimatedMetricValue value={pt.title} />
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pt.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            {widgetUrl && (
              <RevealOnScroll variant="scale" delay={0.1}>
                <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-slate-50/95 via-white to-emerald-50/40 dark:from-[#07090E]/90 dark:via-[#0B101B]/95 dark:to-emerald-950/20 p-4 sm:p-5 shadow-[0_14px_40px_rgba(0,230,118,0.1)]">
                  <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-5 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-emerald-500/40 bg-[#07090E]">
                          <img
                            src={assetPath("/logos/vitanext-ai-bot.jpg")}
                            alt={liveModalT.widgetCardTitle}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full bg-[#00E676] ring-2 ring-[#07090E]" />
                        </div>
                        <div className="min-w-0">
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-700 dark:text-[#00E676]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] animate-pulse" />
                            <span>{liveModalT.badge}</span>
                          </div>
                          <h4 className="mt-1 font-heading text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">
                            {liveModalT.widgetCardTitle}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {liveModalT.widgetSubtitle}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-[#00E676]">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>{liveModalT.verifiedTrackLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-[#00E676]">
                          <ShieldCheck className="h-3 w-3 shrink-0" />
                          <span>{liveModalT.verifiedPrivLabel}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsLiveModalOpen(true)}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E676] to-[#10B981] px-4 text-xs font-bold text-[#07090E] shadow-md hover:brightness-105 transition cursor-pointer"
                        >
                          <Activity className="h-3.5 w-3.5 shrink-0" />
                          <span>{liveModalT.expandLabel}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handlePreviewRefresh}
                          aria-label={liveModalT.refreshLabel}
                          title={liveModalT.refreshLabel}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition cursor-pointer"
                        >
                          <RefreshCw
                            className={`h-4 w-4 ${isPreviewRefreshing ? "animate-spin text-emerald-500" : ""}`}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <button
                        type="button"
                        onClick={() => setIsLiveModalOpen(true)}
                        className="group block w-full overflow-hidden rounded-xl border border-emerald-500/30 bg-[#0B0E14] p-2 sm:p-2.5 text-left shadow-[0_12px_32px_rgba(0,230,118,0.12)] hover:border-emerald-400/70 transition cursor-pointer"
                      >
                        <div className="overflow-hidden rounded-lg bg-white">
                          <img
                            src={previewSrc}
                            alt={`${liveModalT.widgetCardTitle} — Verified by Myfxbook`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="block w-full h-auto select-none transition-transform duration-300 group-hover:scale-[1.01]"
                          />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            )}

            <p className="mt-4 text-[11px] text-slate-500 dark:text-slate-400">
              {t.services.copyTrading.disclaimer}
            </p>
          </div>
        </RevealOnScroll>
      </div>

      <CopyTradingLiveModal
        isOpen={isLiveModalOpen}
        onClose={() => setIsLiveModalOpen(false)}
        connectHref={copyTradingHref}
      />
    </div>
  );
}
