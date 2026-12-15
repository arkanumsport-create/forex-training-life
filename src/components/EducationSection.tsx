"use client";

import React from "react";
import {
  GraduationCap,
  TrendingUp,
  Layers,
  Coins,
  Cpu,
  ShieldCheck,
  Video,
  CheckCircle2,
  Compass,
  BarChart2,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";

const MODULE_ICONS = [TrendingUp, Layers, Coins, Cpu, ShieldCheck];

export default function EducationSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <div id="education" className="mt-12">
      <RevealOnScroll variant="module-open">
        <div className="rounded-3xl border border-slate-200/80 dark:border-white/12 bg-white/80 dark:bg-[#0F141F]/74 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl">
          {/* Заголовок образовательной платформы */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200/80 dark:border-white/10 pb-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-3 py-1 text-xs font-bold text-amber-800 dark:text-[#D4AF37]">
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  <span>{t.services.education.tag}</span>
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  FOREX • XAU/USD • CRYPTO
                </span>
              </div>
              <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {t.services.education.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.services.education.description}
              </p>
            </div>

            {/* Личный Telegram Павла для записи на обучение */}
            <a
              href={siteConfig.socials.telegramPersonal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-lg hover:brightness-105 transition"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span>
                {t.services.education.ctaLabel} ({siteConfig.socials.telegramPersonal.handle})
              </span>
            </a>
          </div>

          {/* Визуальный маршрут обучения (5 реальных модулей) */}
          <div className="mt-8">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-[#D4AF37]">
                {t.services.education.roadmapTitle}
              </h4>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                01 → 05
              </span>
            </div>

            <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {t.services.education.modules.map((mod, idx) => {
                const Icon = MODULE_ICONS[idx % MODULE_ICONS.length];
                return (
                  <RevealOnScroll key={mod} variant="scale" delay={idx * 0.06} className="h-full">
                    <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/85 dark:bg-[#07090E]/70 p-4 transition-all hover:-translate-y-1 hover:border-[#D4AF37]/50">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-amber-700 dark:text-[#D4AF37]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 group-hover:text-[#D4AF37] transition-colors">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="mt-3 text-xs sm:text-[13px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
                          {mod}
                        </p>
                      </div>
                      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/8">
                        <div
                          style={{ width: `${(idx + 1) * 20}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#38BDF8]"
                        />
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>

          {/* Направления: для начинающих и опытных трейдеров + Практические занятия */}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/85 dark:bg-[#07090E]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-[#38BDF8]">
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>{t.services.education.beginnerTrackTitle}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.services.education.beginnerTrackDesc}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/85 dark:bg-[#07090E]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-[#F5B041]">
                  <BarChart2 className="h-4 w-4 shrink-0" />
                  <span>{t.services.education.experiencedTrackTitle}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.services.education.experiencedTrackDesc}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/8 dark:bg-emerald-500/[0.06] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-[#00E676]">
                  <Video className="h-4 w-4 shrink-0" />
                  <span>{t.services.education.formatTitle}</span>
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                  {t.services.education.practiceBadge}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {t.services.education.formats.map((fmt) => (
                  <li
                    key={fmt}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-[#00E676]" />
                    <span>{fmt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
