"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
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
  Clock,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

interface CopyTradingLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectHref: string;
}

type ChartTab = "gain" | "profit" | "trades";

interface LiveMetrics {
  gainPct: number;
  dailyPct: number;
  monthlyPct: number;
  drawdownPct: number;
  profitUsd: number;
  closedProfitUsd: number;
  floatingUsd: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRatePct: number;
  profitFactor: number;
  openPositions: number;
}

interface EquityPoint {
  label: string;
  gainPct: number;
  profitUsd: number;
}

interface RecentTrade {
  symbol: string;
  side: "BUY" | "SELL" | string;
  profitUsd: number;
  gainPct: number;
  closedAt: string;
}

interface LiveStatsPayload {
  name: string;
  updatedAt: string;
  serverTime?: string;
  timeframe: string;
  metrics: LiveMetrics;
  equityCurve: EquityPoint[];
  recentTrades: RecentTrade[];
}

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
];

function formatSigned(val: number, suffix = "", decimals = 2): string {
  const num = Number.isFinite(val) ? val : 0;
  const sign = num > 0 ? "+" : num < 0 ? "-" : "";
  return `${sign}${Math.abs(num).toFixed(decimals)}${suffix}`;
}

function formatUsd(val: number): string {
  const num = Number.isFinite(val) ? val : 0;
  const sign = num > 0 ? "+" : num < 0 ? "-" : "";
  return `${sign}$${Math.abs(num).toFixed(2)}`;
}

function formatUpdatedTime(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function InteractiveEquityChart({
  points,
  mode,
  totalTrades,
  noTradesYet,
}: {
  points: EquityPoint[];
  mode: "gain" | "profit";
  totalTrades: number;
  noTradesYet: string;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const chart = useMemo(() => {
    const W = 760;
    const H = 250;
    const padL = 64;
    const padR = 24;
    const padT = 24;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const safePts: EquityPoint[] =
      points && points.length >= 2
        ? points
        : [
            { label: "START", gainPct: 0, profitUsd: 0 },
            { label: "LIVE", gainPct: 0, profitUsd: 0 },
          ];

    const vals = safePts.map((p) => (mode === "gain" ? p.gainPct : p.profitUsd));
    let minV = Math.min(0, ...vals);
    let maxV = Math.max(0, ...vals);

    if (Math.abs(maxV - minV) < 1e-6) {
      minV = mode === "gain" ? -1 : -50;
      maxV = mode === "gain" ? 1 : 50;
    } else {
      const margin = (maxV - minV) * 0.16;
      minV -= margin;
      maxV += margin;
    }

    const toX = (i: number) =>
      padL + (safePts.length === 1 ? plotW / 2 : (i / (safePts.length - 1)) * plotW);
    const toY = (v: number) => padT + ((maxV - v) / (maxV - minV)) * plotH;

    const coords = safePts.map((p, i) => {
      const v = mode === "gain" ? p.gainPct : p.profitUsd;
      return { x: toX(i), y: toY(v), v, p };
    });

    const lineD = coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");

    const zeroY = toY(0);
    const areaBaseY = Math.min(padT + plotH, Math.max(padT, zeroY));
    const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${areaBaseY.toFixed(1)} L ${coords[0].x.toFixed(1)} ${areaBaseY.toFixed(1)} Z`;

    const gridSteps = 4;
    const grid = Array.from({ length: gridSteps + 1 }, (_, i) => {
      const v = maxV - ((maxV - minV) * i) / gridSteps;
      return { y: padT + (plotH * i) / gridSteps, v };
    });

    const lastVal = vals[vals.length - 1] ?? 0;
    const accent = lastVal < -0.001 ? "#fb7185" : "#00e676";

    return { W, H, padL, padR, padT, padB, plotW, plotH, coords, lineD, areaD, grid, zeroY, accent };
  }, [points, mode]);

  const activePt = hoverIdx !== null && chart.coords[hoverIdx] ? chart.coords[hoverIdx] : null;
  const lastPt = chart.coords[chart.coords.length - 1];

  const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * chart.W;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < chart.coords.length; i++) {
      const d = Math.abs(chart.coords[i].x - relX);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    setHoverIdx(best);
  };

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${chart.W} ${chart.H}`}
        className="block h-auto w-full overflow-visible"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label={mode === "gain" ? "Equity Gain Chart" : "Profit Chart"}
      >
        <defs>
          <linearGradient id={`vnxArea-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chart.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={chart.accent} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal grid */}
        {chart.grid.map((g, i) => (
          <g key={i}>
            <line
              x1={chart.padL}
              y1={g.y}
              x2={chart.W - chart.padR}
              y2={g.y}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity="0.65"
            />
            <text
              x={chart.padL - 8}
              y={g.y + 4}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="11"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {mode === "gain" ? `${g.v.toFixed(1)}%` : `$${g.v.toFixed(0)}`}
            </text>
          </g>
        ))}

        {/* Zero baseline */}
        <line
          x1={chart.padL}
          y1={chart.zeroY}
          x2={chart.W - chart.padR}
          y2={chart.zeroY}
          stroke="#64748b"
          strokeWidth="1.2"
          strokeOpacity="0.8"
        />

        {/* Gradient fill + line */}
        <path d={chart.areaD} fill={`url(#vnxArea-${mode})`} />
        <path
          d={chart.lineD}
          fill="none"
          stroke={chart.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* X axis labels (first, middle, last) */}
        {[0, Math.floor((chart.coords.length - 1) / 2), chart.coords.length - 1]
          .filter((v, idx, arr) => arr.indexOf(v) === idx)
          .map((idx) => {
            const c = chart.coords[idx];
            return (
              <text
                key={idx}
                x={c.x}
                y={chart.H - 10}
                textAnchor={idx === 0 ? "start" : idx === chart.coords.length - 1 ? "end" : "middle"}
                fill="#94a3b8"
                fontSize="10.5"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {c.p.label}
              </text>
            );
          })}

        {/* Live glowing endpoint */}
        {lastPt && (
          <g>
            <circle cx={lastPt.x} cy={lastPt.y} r="9" fill={chart.accent} fillOpacity="0.22" />
            <circle cx={lastPt.x} cy={lastPt.y} r="4.5" fill={chart.accent} stroke="#0b1120" strokeWidth="2" />
          </g>
        )}

        {/* Hover crosshair */}
        {activePt && (
          <g>
            <line
              x1={activePt.x}
              y1={chart.padT}
              x2={activePt.x}
              y2={chart.padT + chart.plotH}
              stroke="#e2e8f0"
              strokeOpacity="0.35"
              strokeDasharray="3 3"
            />
            <circle
              cx={activePt.x}
              cy={activePt.y}
              r="5"
              fill={chart.accent}
              stroke="#ffffff"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>

      {/* Hover tooltip */}
      {activePt && (
        <div
          className="pointer-events-none absolute top-2 z-10 rounded-xl border border-emerald-500/35 bg-[#0f172a]/95 px-3 py-2 text-[11px] font-mono shadow-xl backdrop-blur"
          style={{
            left: activePt.x > chart.W * 0.65 ? "auto" : `calc(${(activePt.x / chart.W) * 100}% + 10px)`,
            right: activePt.x > chart.W * 0.65 ? `calc(${100 - (activePt.x / chart.W) * 100}% + 10px)` : "auto",
          }}
        >
          <div className="text-[10px] text-slate-400">{activePt.p.label}</div>
          <div className="font-bold text-[#00E676]">
            {formatSigned(activePt.p.gainPct, "%")}
          </div>
          <div className="text-slate-200">{formatUsd(activePt.p.profitUsd)}</div>
        </div>
      )}

      {/* Subtle status pill when waiting for first closed trades */}
      {totalTrades === 0 && (
        <div className="mt-1 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111827] px-3 py-1 text-[11px] font-medium text-slate-300">
            <Clock className="h-3 w-3 text-[#00E676]" />
            <span>{noTradesYet}</span>
          </span>
        </div>
      )}
    </div>
  );
}

export default function CopyTradingLiveModal({
  isOpen,
  onClose,
  connectHref,
}: CopyTradingLiveModalProps) {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const modal = t.services.copyTrading.liveModal;
  const statsUrl = siteConfig.socials.copyTradingStatsUrl?.trim() || "";

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<ChartTab>("gain");
  const [stats, setStats] = useState<LiveStatsPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchStats = useCallback(async () => {
    if (!statsUrl) return;
    setLoading(true);
    setLoadError(false);
    try {
      const sep = statsUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${statsUrl}${sep}_t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as LiveStatsPayload;
      if (!json || !json.metrics) throw new Error("Invalid payload");
      setStats(json);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [statsUrl]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    fetchStats();
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, fetchStats]);

  if (!mounted) return null;

  const m = stats?.metrics;
  const tabs: { id: ChartTab; label: string }[] = [
    { id: "gain", label: modal.tabGain },
    { id: "profit", label: modal.tabProfit },
    { id: "trades", label: modal.tabSummary },
  ];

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
            {/* Шапка */}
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
                {statsUrl && (
                  <button
                    type="button"
                    onClick={fetchStats}
                    aria-label={modal.refreshLabel}
                    title={modal.refreshLabel}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${loading ? "animate-spin text-emerald-500" : ""}`}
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

            {/* Основное содержимое */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
              {statsUrl ? (
                <>
                  {/* Плашки прямого потока */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Activity className="h-4 w-4 text-emerald-600 dark:text-[#00E676] shrink-0" />
                      <span>{stats?.name || modal.widgetCardTitle}</span>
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

                  {/* 4 карточки KPI */}
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {modal.kpiGain}
                      </div>
                      <div
                        className={`mt-1 font-mono text-lg sm:text-xl font-extrabold ${
                          (m?.gainPct ?? 0) < 0 ? "text-rose-400" : "text-[#00E676]"
                        }`}
                      >
                        {m ? formatSigned(m.gainPct, "%") : "—"}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                        {m ? formatUsd(m.profitUsd) : "..."}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {modal.kpiMonthly}
                      </div>
                      <div
                        className={`mt-1 font-mono text-lg sm:text-xl font-extrabold ${
                          (m?.monthlyPct ?? 0) < 0 ? "text-rose-400" : "text-sky-400"
                        }`}
                      >
                        {m ? formatSigned(m.monthlyPct, "%") : "—"}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                        {m ? `${formatSigned(m.dailyPct, "%")} / 24h` : "..."}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {modal.kpiDrawdown}
                      </div>
                      <div
                        className={`mt-1 font-mono text-lg sm:text-xl font-extrabold ${
                          (m?.drawdownPct ?? 0) > 5 ? "text-amber-400" : "text-slate-100"
                        }`}
                      >
                        {m ? `${m.drawdownPct.toFixed(2)}%` : "—"}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                        PF: {m ? m.profitFactor.toFixed(2) : "—"}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {modal.kpiTrades}
                      </div>
                      <div className="mt-1 font-mono text-lg sm:text-xl font-extrabold text-white">
                        {m ? m.totalTrades : "—"}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                        {m
                          ? `${modal.winRateLabel}: ${m.winRatePct.toFixed(0)}% • ${modal.openPosLabel}: ${m.openPositions}`
                          : "..."}
                      </div>
                    </div>
                  </div>

                  {/* Тёмный интерактивный терминал */}
                  <div className="relative overflow-hidden rounded-2xl border border-emerald-500/35 bg-[#0B1120] p-3.5 sm:p-4 shadow-[0_18px_48px_rgba(0,230,118,0.12)]">
                    <div className="pointer-events-none absolute -top-20 left-1/2 h-36 w-2/3 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />

                    <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#00E676]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00E676] animate-pulse" />
                          <span>LIVE • AUTO-SYNC</span>
                        </span>
                        {stats?.updatedAt && (
                          <span className="font-mono text-[10px] text-slate-400">
                            {modal.updatedLabel}: {formatUpdatedTime(stats.updatedAt)}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#111827] p-1">
                        {tabs.map((tab) => {
                          const isActive = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setActiveTab(tab.id)}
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
                    </div>

                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0d1422] p-3 sm:p-4">
                      {loading && !stats ? (
                        <div className="flex min-h-[240px] items-center justify-center font-mono text-xs text-emerald-400">
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          <span>{modal.refreshLabel}...</span>
                        </div>
                      ) : loadError && !stats ? (
                        <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 px-4 text-center">
                          <Activity className="h-7 w-7 text-emerald-400/80" />
                          <p className="max-w-sm text-xs sm:text-sm text-slate-300">
                            {modal.loadErrorNote}
                          </p>
                          <button
                            type="button"
                            onClick={fetchStats}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 text-xs font-semibold text-[#00E676] hover:bg-emerald-500/25 transition cursor-pointer"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            <span>{modal.refreshLabel}</span>
                          </button>
                        </div>
                      ) : activeTab === "trades" ? (
                        stats && stats.recentTrades.length > 0 ? (
                          <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs">
                              <thead>
                                <tr className="border-b border-white/10 text-[10px] uppercase tracking-wider text-slate-400">
                                  <th className="py-2 pr-3">{modal.colPair}</th>
                                  <th className="py-2 pr-3">{modal.colSide}</th>
                                  <th className="py-2 pr-3 text-right">{modal.colProfit}</th>
                                  <th className="py-2 text-right">{modal.colDate}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/5">
                                {stats.recentTrades.map((tr, i) => {
                                  const isPos = tr.profitUsd >= 0;
                                  return (
                                    <tr key={`${tr.closedAt}-${tr.symbol}-${i}`} className="text-slate-200">
                                      <td className="py-2.5 pr-3 font-bold text-white">{tr.symbol}</td>
                                      <td className="py-2.5 pr-3">
                                        <span
                                          className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold ${
                                            tr.side === "BUY"
                                              ? "bg-emerald-500/15 text-[#00E676]"
                                              : "bg-rose-500/15 text-rose-400"
                                          }`}
                                        >
                                          {tr.side}
                                        </span>
                                      </td>
                                      <td
                                        className={`py-2.5 pr-3 text-right font-bold ${
                                          isPos ? "text-[#00E676]" : "text-rose-400"
                                        }`}
                                      >
                                        {formatUsd(tr.profitUsd)}{" "}
                                        <span className="text-[10px] font-normal text-slate-400">
                                          ({formatSigned(tr.gainPct, "%")})
                                        </span>
                                      </td>
                                      <td className="py-2.5 text-right text-[11px] text-slate-400">
                                        {tr.closedAt}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="flex min-h-[220px] flex-col items-center justify-center gap-2.5 px-4 text-center">
                            <Clock className="h-7 w-7 text-emerald-400/80" />
                            <h4 className="text-sm font-bold text-white">{modal.noTradesYet}</h4>
                            <p className="max-w-sm text-xs text-slate-400">{modal.waitingNote}</p>
                          </div>
                        )
                      ) : (
                        <InteractiveEquityChart
                          points={stats?.equityCurve || []}
                          mode={activeTab}
                          totalTrades={m?.totalTrades ?? 0}
                          noTradesYet={modal.noTradesYet}
                        />
                      )}
                    </div>
                  </div>

                  {/* Правила риск-менеджмента */}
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

                  {/* 10 активных пар */}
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

            {/* Нижняя панель */}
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
