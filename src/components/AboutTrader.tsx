"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Award, TrendingUp, Cpu, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import AnimatedSectionHeader from "@/components/AnimatedSectionHeader";
import MarketStructureVisual from "@/components/MarketStructureVisual";

function AnimatedCounterValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();

  const isNumericPlus = /^(\d+)\+$/.test(value.trim());
  const targetNum = isNumericPlus ? parseInt(value, 10) : 0;
  const [displayNum, setDisplayNum] = useState(prefersReduced ? targetNum : 0);

  useEffect(() => {
    if (!isNumericPlus || !inView) return;
    if (prefersReduced) {
      setDisplayNum(targetNum);
      return;
    }

    let frame = 0;
    const totalFrames = 28;
    const id = setInterval(() => {
      frame += 1;
      const next = Math.round((frame / totalFrames) * targetNum);
      setDisplayNum(next);
      if (frame >= totalFrames) clearInterval(id);
    }, 28);

    return () => clearInterval(id);
  }, [inView, isNumericPlus, prefersReduced, targetNum]);

  return (
    <div ref={ref} className="font-mono text-lg sm:text-xl font-bold">
      {isNumericPlus ? `${displayNum}+` : value}
    </div>
  );
}

const PRODUCT_HREFS = ["#education", "#signals", "#copy-trading"];

export default function AboutTrader() {
  const { showAuthorPhoto } = siteConfig.features;
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeader
          badge={t.about.badge}
          badgeIcon={<Award className="h-3.5 w-3.5" />}
          badgeTone="gold"
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 items-start lg:grid-cols-12">
          {/* Левая колонка: Визуальная модель анализа (3 видео без звука) или фото автора */}
          <RevealOnScroll className="lg:col-span-5" variant="module-open" delay={0.05}>
            {showAuthorPhoto ? (
              <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white/80 dark:bg-[#0F141F]/74 p-3 backdrop-blur-md shadow-2xl">
                <img
                  src={assetPath(siteConfig.about.authorPhotoPath)}
                  alt={t.about.authorName}
                  loading="lazy"
                  className="h-96 w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {t.about.authorName}
                    </h3>
                    <p className="text-xs text-amber-700 dark:text-[#D4AF37]">
                      {t.about.authorRole}
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-[#00E676]">
                    17+ YEARS
                  </span>
                </div>
              </div>
            ) : (
              <MarketStructureVisual />
            )}
          </RevealOnScroll>

          {/* Правая колонка: История сообщества трейдеров, 3 продукта и анимированные счётчики */}
          <RevealOnScroll className="lg:col-span-7 space-y-6" variant="module-open" delay={0.12}>
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 p-6 sm:p-7 space-y-4 backdrop-blur-md shadow-xl">
              {t.about.storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  {paragraph}
                </p>
              ))}

              {/* 3 ключевых продукта */}
              <div className="mt-4 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {t.about.pillars.map((pillar, idx) => (
                  <a
                    key={pillar.title}
                    href={PRODUCT_HREFS[idx] || "#education"}
                    className="group rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/85 dark:bg-[#07090E]/70 p-3.5 transition hover:border-[#D4AF37]/50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          idx === 0
                            ? "text-amber-600 dark:text-[#D4AF37]"
                            : idx === 1
                            ? "text-emerald-600 dark:text-[#00E676]"
                            : "text-sky-600 dark:text-[#38BDF8]"
                        }`}
                      />
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#D4AF37] transition" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-[#F5B041] transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.desc}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Анимированная статистика проекта */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {t.about.counters.map((counter, idx) => {
                const isGold = counter.accent === "gold";
                return (
                  <div
                    key={counter.label}
                    className="rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 p-4 text-center backdrop-blur-md shadow-sm hover:border-[#D4AF37]/50 transition"
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100/90 dark:bg-[#07090E]/85 border border-slate-200 dark:border-white/10">
                      {idx === 0 && (
                        <Award className="h-4 w-4 text-amber-600 dark:text-[#D4AF37]" />
                      )}
                      {idx === 1 && (
                        <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-[#00E676]" />
                      )}
                      {idx === 2 && (
                        <Clock className="h-4 w-4 text-emerald-600 dark:text-[#00E676]" />
                      )}
                      {idx === 3 && (
                        <Cpu className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
                      )}
                    </div>
                    <div
                      className={
                        isGold
                          ? "text-amber-700 dark:text-[#F5B041]"
                          : "text-emerald-700 dark:text-[#00E676]"
                      }
                    >
                      <AnimatedCounterValue value={counter.value} />
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {counter.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
