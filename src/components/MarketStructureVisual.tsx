"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Droplets, ShieldCheck } from "lucide-react";
import { assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import { AnimatedMetricValue } from "@/components/AnimatedCounter";

type SchematicMode = "structure" | "liquidity" | "options";

const MODE_ORDER: SchematicMode[] = ["structure", "liquidity", "options"];

const VIDEO_MAP: Record<
  SchematicMode,
  { src: string; step: string; tag: string }
> = {
  structure: {
    src: "/videos/analysis-structure.mp4",
    step: "01 / 03",
    tag: "BOS / CHoCH",
  },
  liquidity: {
    src: "/videos/analysis-liquidity.mp4",
    step: "02 / 03",
    tag: "BSL / SSL",
  },
  options: {
    src: "/videos/analysis-options.mp4",
    step: "03 / 03",
    tag: "OPTIONS & RISK",
  },
};

export default function MarketStructureVisual() {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const [mode, setMode] = useState<SchematicMode>("structure");
  const videoRef = useRef<HTMLVideoElement | null>(null);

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

  const activeVideo = VIDEO_MAP[mode];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.play().catch(() => {});
  }, [mode]);

  const handleVideoEnded = () => {
    const idx = MODE_ORDER.indexOf(mode);
    const next = MODE_ORDER[(idx + 1) % MODE_ORDER.length];
    setMode(next);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 p-5 sm:p-6 backdrop-blur-md shadow-2xl">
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
              {t.about.authorName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {t.about.authorRole}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-[#00E676]">
          <AnimatedMetricValue value="H4 / H1" />
        </span>
      </div>

      {/* Интерактивные вкладки 3 видео-моделей: Рыночная структура / Ликвидность / Опционы и Риск */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100/90 dark:bg-[#07090E]/80 p-1 border border-slate-200 dark:border-white/8">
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

      {/* Современный 16:9 плеер без звука (последовательная смена 48.02 -> 48.03 -> 48.04) */}
      <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/12 bg-[#05070B] shadow-inner">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <video
              ref={videoRef}
              key={activeVideo.src}
              src={assetPath(activeVideo.src)}
              autoPlay
              muted
              playsInline
              preload="metadata"
              onLoadedData={() => videoRef.current?.play().catch(() => {})}
              onEnded={handleVideoEnded}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Деликатный верхний/нижний градиент и бейджи шага */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/65 via-black/20 to-transparent px-3 py-2.5">
          <span className="rounded-md border border-[#D4AF37]/45 bg-black/65 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F5B041] backdrop-blur-md">
            {activeVideo.step}
          </span>
          <span className="rounded-md border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300 backdrop-blur-md">
            {activeVideo.tag}
          </span>
        </div>

        {/* Индикаторы последовательности внизу */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3 pb-2.5 pt-6">
          {MODE_ORDER.map((item) => (
            <span
              key={item}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                item === mode
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#38BDF8]"
                  : "bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {activeDesc}
      </p>
    </div>
  );
}
