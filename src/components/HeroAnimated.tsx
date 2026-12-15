"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  Radio,
  Copy,
  ShieldCheck,
  BarChart3,
  Zap,
} from "lucide-react";
import { assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import MarketQuotesPanel from "@/components/MarketQuotesPanel";
import { AnimatedMetricValue } from "@/components/AnimatedCounter";

export default function HeroAnimated({
  onSelectChartSymbol,
}: {
  onSelectChartSymbol?: (tvSymbol: string) => void;
}) {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const prefersReduced = useReducedMotion();

  const brandWords = t.hero.animatedTitle.split(" ");

  return (
    <section className="relative overflow-hidden bg-transparent border-b border-slate-200/70 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Левая колонка: Логотип, Канал, Анимированный заголовок, Описание, 3 CTA кнопки */}
          <div className="lg:col-span-6 lg:pt-2 min-w-0">
            {/* Фирменный бейдж с логотипом */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-white/90 dark:bg-[#0F141F]/90 pl-1.5 pr-3.5 py-1 backdrop-blur-md shadow-sm"
            >
              <img
                src={assetPath("/logo.png")}
                alt="ForexTraining Life"
                className="h-6 w-6 rounded-full border border-[#D4AF37]/60 object-cover shrink-0"
              />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-amber-700 dark:text-[#D4AF37] truncate uppercase">
                {t.hero.academyLabel}
              </span>
            </motion.div>

            {/* Главный анимированный заголовок ForexTraining Life */}
            <h1
              aria-label={t.hero.animatedTitle}
              className="mt-5 font-display font-bold tracking-tight text-[clamp(1.9rem,9vw,4.35rem)] leading-[1.04] text-slate-900 dark:text-white break-words"
            >
              {brandWords.map((word, wordIdx) => {
                const isLife = word.toLowerCase().includes("life");
                return (
                  <span key={`${word}-${wordIdx}`} className="mr-3 inline-block">
                    {Array.from(word).map((char, charIdx) => {
                      const delay = (wordIdx * 6 + charIdx) * 0.028;
                      return (
                        <motion.span
                          key={`${char}-${charIdx}`}
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, y: 14, filter: "blur(5px)" }
                          }
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.36,
                            delay,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={
                            isLife
                              ? "inline-block bg-gradient-to-r from-[#D4AF37] via-[#F5B041] to-[#38BDF8] bg-clip-text text-transparent"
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

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mt-3 font-heading text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                {t.hero.welcomeLine}
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-amber-700 dark:text-[#D4AF37]">
                {t.hero.slogan}
              </p>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.hero.subtitle}
              </p>
            </motion.div>

            {/* 3 выразительные кнопки: Обучение + Торговые сигналы + Копи трейдинг */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#education"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-sm font-bold text-[#07090E] shadow-[0_10px_28px_rgba(212,175,55,0.25)] hover:brightness-105 hover:-translate-y-0.5 transition-all"
              >
                <GraduationCap className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaEducation}</span>
              </a>

              <a
                href="#signals"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/12 px-5 text-sm font-bold text-emerald-700 dark:text-[#00E676] backdrop-blur-md hover:bg-emerald-500 hover:text-[#07090E] hover:-translate-y-0.5 transition-all"
              >
                <Radio className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaSignals}</span>
              </a>

              <a
                href="#copy-trading"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-sky-500/45 bg-sky-500/12 px-5 text-sm font-bold text-sky-700 dark:text-[#38BDF8] backdrop-blur-md hover:bg-sky-500 hover:text-[#07090E] hover:-translate-y-0.5 transition-all"
              >
                <Copy className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaCopyTrading}</span>
              </a>
            </motion.div>

            {/* 3 карточки ключевых преимуществ */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {t.hero.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-[#0F141F]/80 p-3.5 backdrop-blur-md shadow-sm hover:border-[#D4AF37]/40 transition"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {idx === 0 && (
                      <BarChart3 className="h-4 w-4 shrink-0 text-amber-600 dark:text-[#D4AF37]" />
                    )}
                    {idx === 1 && (
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00E676]" />
                    )}
                    {idx === 2 && (
                      <Zap className="h-4 w-4 shrink-0 text-sky-600 dark:text-[#38BDF8]" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    <AnimatedMetricValue value={item.value} />
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Правая колонка: Рыночные котировки со Sparkline и честным статусом данных */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0"
          >
            <MarketQuotesPanel onSelectChartSymbol={onSelectChartSymbol} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
