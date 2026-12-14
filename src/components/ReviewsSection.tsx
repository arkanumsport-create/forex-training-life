"use client";

import React from "react";
import {
  MessageSquareQuote,
  Image as ImageIcon,
  PlayCircle,
  BookOpen,
  Send,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function ReviewsSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="blur">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/88 dark:bg-[#0F141F]/88 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-700 dark:text-[#D4AF37] backdrop-blur-md shadow-sm">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              {t.reviewsSection.badge}
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.reviewsSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.reviewsSection.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        {/* 4 честных формата отзывов: Текст, Скриншоты, Видео, Истории учеников */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.reviewsSection.cards.map((card, idx) => (
            <RevealOnScroll key={card.tag} delay={idx * 0.07} className="h-full">
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/92 dark:bg-[#0F141F]/88 p-5 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/55">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-[#D4AF37]">
                      {card.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                      <Clock className="h-2.5 w-2.5 text-[#D4AF37]" />
                      {t.reviewsSection.comingSoonTag}
                    </span>
                  </div>

                  {/* Визуальный превью-блок для каждого формата */}
                  <div className="mt-4 flex h-24 items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-white/12 bg-slate-50/90 dark:bg-[#07090E]/75 transition-colors group-hover:border-[#D4AF37]/45">
                    {card.kind === "text" && (
                      <MessageSquareQuote className="h-8 w-8 text-amber-600 dark:text-[#D4AF37]" />
                    )}
                    {card.kind === "screenshot" && (
                      <ImageIcon className="h-8 w-8 text-sky-600 dark:text-[#38BDF8]" />
                    )}
                    {card.kind === "video" && (
                      <PlayCircle className="h-8 w-8 text-rose-600 dark:text-[#FF3D57]" />
                    )}
                    {card.kind === "story" && (
                      <BookOpen className="h-8 w-8 text-emerald-600 dark:text-[#00E676]" />
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 pt-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>{card.meta}</span>
                  <span className="font-mono text-amber-700 dark:text-[#D4AF37]">FTL</span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Баннер приглашения оставить реальный отзыв в Telegram */}
        <RevealOnScroll delay={0.18}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/92 dark:bg-[#0F141F]/90 p-6 backdrop-blur-xl shadow-lg sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {t.reviewsSection.ctaTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {t.reviewsSection.ctaSubtitle}
              </p>
            </div>
            <a
              href={siteConfig.socials.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span>{t.reviewsSection.ctaBtn}</span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
