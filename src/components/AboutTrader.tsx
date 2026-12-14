"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Award, TrendingUp, Youtube, Users, CheckCircle2 } from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import MarketStructureVisual from "@/components/MarketStructureVisual";

function AnimatedCounterValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();

  const isNumericYears = /^\d+\+$/.test(value.trim());
  const targetNum = isNumericYears ? parseInt(value, 10) : 0;
  const [displayNum, setDisplayNum] = useState(prefersReduced ? targetNum : 0);

  useEffect(() => {
    if (!isNumericYears || !inView) return;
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
  }, [inView, isNumericYears, prefersReduced, targetNum]);

  return (
    <div ref={ref} className="font-mono text-lg sm:text-xl font-bold">
      {isNumericYears ? `${displayNum}+` : value}
    </div>
  );
}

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
        <RevealOnScroll variant="blur">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/88 dark:bg-[#0F141F]/88 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-700 dark:text-[#D4AF37] backdrop-blur-md shadow-sm">
              <Award className="h-3.5 w-3.5" />
              {t.about.badge}
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.about.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 items-start lg:grid-cols-12">
          {/* Левая колонка: Фото автора (если включено) или интерактивная схема методологии */}
          <RevealOnScroll className="lg:col-span-5" variant="scale" delay={0.05}>
            {showAuthorPhoto ? (
              <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white/90 dark:bg-[#0F141F]/90 p-3 backdrop-blur-xl shadow-2xl">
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

          {/* Правая колонка: История, 3 столпа методологии и анимированные счётчики */}
          <RevealOnScroll className="lg:col-span-7 space-y-6" delay={0.12}>
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#0F141F]/88 p-6 sm:p-7 space-y-4 backdrop-blur-xl shadow-lg">
              {t.about.storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  {paragraph}
                </p>
              ))}

              {/* Ключевые опоры методологии */}
              <div className="mt-4 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {t.about.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-[#07090E]/75 p-3.5"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 mb-2 ${
                        idx === 0
                          ? "text-amber-600 dark:text-[#D4AF37]"
                          : idx === 1
                          ? "text-sky-600 dark:text-[#38BDF8]"
                          : "text-emerald-600 dark:text-[#00E676]"
                      }`}
                    />
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.desc}
                    </p>
                  </div>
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
                    className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#0F141F]/88 p-4 text-center backdrop-blur-xl shadow-sm hover:border-[#D4AF37]/50 transition"
                  >
                    <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#07090E] border border-slate-200 dark:border-white/10">
                      {idx === 0 && (
                        <Award className="h-4 w-4 text-amber-600 dark:text-[#D4AF37]" />
                      )}
                      {idx === 1 && (
                        <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-[#00E676]" />
                      )}
                      {idx === 2 && (
                        <Youtube className="h-4 w-4 text-rose-600 dark:text-[#FF3D57]" />
                      )}
                      {idx === 3 && (
                        <Users className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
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
