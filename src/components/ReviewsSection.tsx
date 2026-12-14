"use client";

import React from "react";
import { MessageSquareQuote, Star, Send, Clock } from "lucide-react";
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
      className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10 transition-colors"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 dark:border-[#F5B041]/30 bg-white/85 dark:bg-[#111622]/85 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-700 dark:text-[#F5B041] backdrop-blur-md shadow-sm">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              {t.reviewsSection.badge}
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.reviewsSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {t.reviewsSection.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.reviewsSection.cards.map((card, idx) => (
            <RevealOnScroll key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/88 dark:bg-[#111622]/82 p-6 backdrop-blur-md shadow-lg transition hover:border-amber-500/50 dark:hover:border-[#F5B041]/45">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-amber-700 dark:text-[#F5B041] border border-amber-500/30">
                      {card.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                      <Clock className="h-3 w-3" />
                      {t.reviewsSection.comingSoonTag}
                    </span>
                  </div>

                  {/* 5 звёзд */}
                  <div className="mt-4 flex items-center gap-1 text-amber-500 dark:text-[#F5B041]">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 pt-3.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>{card.meta}</span>
                  <span className="font-mono text-amber-600 dark:text-[#F5B041]">
                    ForexTraining Life
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Баннер-приглашение в Telegram */}
        <RevealOnScroll delay={0.18}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/88 dark:bg-[#111622]/85 p-6 backdrop-blur-md shadow-lg sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#F5B041] to-[#00E676] px-5 py-3 text-xs sm:text-sm font-extrabold text-[#0B0E14] shadow-md hover:opacity-95 transition"
            >
              <Send className="h-4 w-4" />
              <span>{t.reviewsSection.ctaBtn}</span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
