"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Droplets, ShieldCheck } from "lucide-react";
import { assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

type SchematicMode = "structure" | "liquidity" | "options";

export default function MarketStructureVisual() {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const [mode, setMode] = useState<SchematicMode>("structure");

  const tabs: { key: SchematicMode; label: string; icon: React.ReactNode }[] = [
    {
      key: "structure",
      label: t.about.schematic.structureTab,
      icon: <Layers className="h-3.5 w-3.5 shrink-0" />,
    },
    {
      key: "liquidity",
      label: t.about.schematic.liquidityTab,
      icon: <Droplets className="h-3.5 w-3.5 shrink-0" />,
    },
    {
      key: "options",
      label: t.about.schematic.optionsTab,
      icon: <ShieldCheck className="h-3.5 w-3.5 shrink-0" />,
    },
  ];

  const activeDesc =
    mode === "structure"
      ? t.about.schematic.structureDesc
      : mode === "liquidity"
      ? t.about.schematic.liquidityDesc
      : t.about.schematic.optionsDesc;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/92 dark:bg-[#0F141F]/90 p-5 sm:p-6 backdrop-blur-xl shadow-2xl">
      {/* Шапка карточки с логотипом */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={assetPath("/logo.png")}
            alt="ForexTraining Life"
            className="h-12 w-12 rounded-xl border border-[#D4AF37]/60 object-cover shadow shrink-0"
          />
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-bold tracking-wider text-amber-700 dark:text-[#D4AF37] uppercase block truncate">
              {t.about.schematic.headerTag}
            </span>
            <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              ForexTraining Life
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {t.about.authorRole}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-[#00E676]">
          XAU/USD
        </span>
      </div>

      {/* Интерактивные вкладки схем рыночной структуры / ликвидности / опционов */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 dark:bg-[#07090E] p-1 border border-slate-200 dark:border-white/8">
        {tabs.map((tab) => {
          const active = mode === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setMode(tab.key)}
              className={`relative flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition cursor-pointer ${
                active
                  ? "text-[#07090E]"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="schematic-mode-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F5B041]"
                />
              )}
              <span className="relative z-10 shrink-0">{tab.icon}</span>
              <span className="relative z-10 truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SVG-терминальная схема */}
      <div className="mt-4 rounded-xl border border-slate-200 dark:border-white/10 bg-[#07090E] p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-2">
          <span>XAU/USD • H1 / D1 MODEL</span>
          <span className="text-[#D4AF37]">
            {mode === "structure"
              ? "BOS / CHoCH"
              : mode === "liquidity"
              ? "BSL / SSL SWEEP"
              : "OPTIONS + R:R 1:3"}
          </span>
        </div>

        <svg viewBox="0 0 360 155" className="w-full h-36 overflow-visible">
          <defs>
            <linearGradient id="structFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Сетка терминала */}
          {[35, 75, 115].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="360"
              y2={y}
              stroke="rgba(148,163,184,0.12)"
              strokeDasharray="4 4"
            />
          ))}

          {mode === "structure" && (
            <g>
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                d="M15 125 L68 78 L108 102 L175 48 L215 74 L288 26 L345 40"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* BOS линия */}
              <line
                x1="68"
                y1="78"
                x2="165"
                y2="78"
                stroke="#00E676"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <text x="115" y="72" fill="#00E676" fontSize="9" fontFamily="monospace">
                BOS
              </text>
              <line
                x1="175"
                y1="48"
                x2="275"
                y2="48"
                stroke="#38BDF8"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <text x="224" y="42" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                HH / BOS
              </text>
              {[
                { cx: 68, cy: 78, lbl: "HL" },
                { cx: 108, cy: 102, lbl: "HL" },
                { cx: 175, cy: 48, lbl: "HH" },
                { cx: 215, cy: 74, lbl: "HL" },
                { cx: 288, cy: 26, lbl: "HH" },
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.cx} cy={pt.cy} r="4" fill="#07090E" stroke="#F5B041" strokeWidth="2" />
                </g>
              ))}
            </g>
          )}

          {mode === "liquidity" && (
            <g>
              {/* SSL / BSL пулы ликвидности */}
              <rect x="20" y="102" width="320" height="22" rx="4" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
              <text x="28" y="116" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                SSL LIQUIDITY POOL (STOP CLUSTER)
              </text>
              <rect x="195" y="18" width="145" height="20" rx="4" fill="rgba(0,230,118,0.12)" stroke="rgba(0,230,118,0.4)" strokeDasharray="3 3" />
              <text x="204" y="31" fill="#00E676" fontSize="9" fontFamily="monospace">
                BSL TARGET ZONE
              </text>
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                d="M18 65 L85 95 L135 82 L162 128 L205 70 L248 84 L322 28"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="162" cy="128" r="5" fill="#FF3D57" />
              <text x="148" y="144" fill="#FF3D57" fontSize="9" fontFamily="monospace">
                SWEEP
              </text>
            </g>
          )}

          {mode === "options" && (
            <g>
              {/* Опционный баланс и R:R 1:3 */}
              <rect x="24" y="92" width="312" height="24" rx="4" fill="rgba(212,175,55,0.14)" stroke="#D4AF37" strokeDasharray="4 3" />
              <text x="32" y="107" fill="#F5B041" fontSize="9" fontFamily="monospace">
                D1 OPTIONS BALANCE ZONE
              </text>
              {/* Risk / Reward блок */}
              <rect x="180" y="24" width="130" height="72" rx="3" fill="rgba(0,230,118,0.14)" stroke="rgba(0,230,118,0.45)" />
              <rect x="180" y="96" width="130" height="24" rx="3" fill="rgba(255,61,87,0.16)" stroke="rgba(255,61,87,0.45)" />
              <text x="188" y="38" fill="#00E676" fontSize="9" fontFamily="monospace">
                TP (R:R 1 : 3.0)
              </text>
              <text x="188" y="112" fill="#FF3D57" fontSize="9" fontFamily="monospace">
                SL PROTECTION
              </text>
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                d="M25 56 L115 94 L180 96 L245 56 L308 26"
                fill="none"
                stroke="#00E676"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>
      </div>

      <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {activeDesc}
      </p>
    </div>
  );
}
