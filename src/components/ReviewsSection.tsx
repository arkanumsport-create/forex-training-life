"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareQuote,
  Image as ImageIcon,
  PlayCircle,
  BookOpen,
  Send,
  Clock,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import {
  TEXT_REVIEWS,
  SCREENSHOT_REVIEWS,
} from "@/config/reviewsData";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import AnimatedSectionHeader from "@/components/AnimatedSectionHeader";

type ReviewTabKind = "text" | "screenshot" | "video" | "story";

interface LightboxMediaItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  tag: string;
}

function renderTabIcon(kind: ReviewTabKind, className = "h-5 w-5") {
  switch (kind) {
    case "text":
      return (
        <MessageSquareQuote
          className={`${className} text-amber-600 dark:text-[#D4AF37]`}
        />
      );
    case "screenshot":
      return (
        <ImageIcon
          className={`${className} text-sky-600 dark:text-[#38BDF8]`}
        />
      );
    case "video":
      return (
        <PlayCircle
          className={`${className} text-rose-600 dark:text-[#FF3D57]`}
        />
      );
    case "story":
      return (
        <BookOpen
          className={`${className} text-emerald-600 dark:text-[#00E676]`}
        />
      );
  }
}

export default function ReviewsSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  const [openModalTab, setOpenModalTab] = useState<ReviewTabKind | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLightboxItems = useMemo<LightboxMediaItem[]>(() => {
    if (openModalTab === "text") {
      return TEXT_REVIEWS.filter((item) => Boolean(item.image)).map((item) => ({
        id: item.id,
        image: item.image as string,
        title: item.author[lang],
        caption: item.quote[lang],
        tag: item.badge[lang],
      }));
    }
    if (openModalTab === "screenshot") {
      return SCREENSHOT_REVIEWS.map((item) => ({
        id: item.id,
        image: item.image,
        title: item.title[lang],
        caption: item.caption[lang],
        tag: item.tag,
      }));
    }
    return [];
  }, [openModalTab, lang]);

  const activeModalCard = useMemo(
    () =>
      openModalTab
        ? t.reviewsSection.cards.find((c) => c.kind === openModalTab) ?? null
        : null,
    [openModalTab, t.reviewsSection.cards]
  );

  useEffect(() => {
    setLightboxIndex(null);
  }, [openModalTab]);

  useEffect(() => {
    const isOverlayOpen = openModalTab !== null || lightboxIndex !== null;
    if (!isOverlayOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else if (openModalTab !== null) {
          setOpenModalTab(null);
        }
      } else if (
        e.key === "ArrowRight" &&
        lightboxIndex !== null &&
        activeLightboxItems.length > 0
      ) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % activeLightboxItems.length
        );
      } else if (
        e.key === "ArrowLeft" &&
        lightboxIndex !== null &&
        activeLightboxItems.length > 0
      ) {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + activeLightboxItems.length) % activeLightboxItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [openModalTab, lightboxIndex, activeLightboxItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && activeLightboxItems[lightboxIndex]
      ? activeLightboxItems[lightboxIndex]
      : null;

  const isTabLive = (kind: ReviewTabKind) =>
    (kind === "text" && TEXT_REVIEWS.length > 0) ||
    (kind === "screenshot" && SCREENSHOT_REVIEWS.length > 0);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeader
          badge={t.reviewsSection.badge}
          badgeIcon={<MessageSquareQuote className="h-3.5 w-3.5" />}
          badgeTone="gold"
          title={t.reviewsSection.title}
          subtitle={t.reviewsSection.subtitle}
        />

        {/* 4 отдельные вкладки-карточки, открывающие новое модальное окно */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.reviewsSection.cards.map((card, idx) => {
            const isSelected = openModalTab === card.kind;
            const live = isTabLive(card.kind);

            return (
              <RevealOnScroll
                key={card.kind}
                variant="module-open"
                delay={idx * 0.06}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setOpenModalTab(card.kind)}
                  className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left backdrop-blur-md shadow-lg transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#D4AF37] bg-white/92 dark:bg-[#131A29]/92 ring-2 ring-[#D4AF37]/30 -translate-y-0.5"
                      : "border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0F141F]/74 hover:-translate-y-1 hover:border-[#D4AF37]/55"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-[#D4AF37]">
                        {card.tag}
                      </span>
                      {live ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          {t.reviewsSection.publishedTag}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                          <Clock className="h-2.5 w-2.5 text-[#D4AF37]" />
                          {t.reviewsSection.comingSoonTag}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isSelected
                            ? "border-[#D4AF37]/60 bg-[#D4AF37]/15"
                            : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#07090E]/75 group-hover:border-[#D4AF37]/40"
                        }`}
                      >
                        {renderTabIcon(card.kind)}
                      </div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 pt-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <span>{card.meta}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-amber-700 dark:text-[#F5B041] group-hover:translate-x-0.5 transition-transform">
                      <span>{t.reviewsSection.openWindow}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Баннер приглашения оставить реальный отзыв в Telegram */}
        <RevealOnScroll variant="module-open" delay={0.14}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0F141F]/74 p-6 backdrop-blur-md shadow-lg sm:flex-row sm:items-center">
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

      {/* Отдельное модальное окно для выбранной вкладки */}
      <AnimatePresence>
        {openModalTab !== null && activeModalCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenModalTab(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
            style={{
              paddingTop: "max(16px, env(safe-area-inset-top))",
              paddingBottom: "max(16px, env(safe-area-inset-bottom))",
              paddingLeft: "max(12px, env(safe-area-inset-left))",
              paddingRight: "max(12px, env(safe-area-inset-right))",
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reviews-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/15 bg-white/95 dark:bg-[#0B0E14]/96 text-slate-900 dark:text-slate-100 shadow-2xl"
            >
              {/* Верхняя шапка окна + переключатель всех 4 вкладок */}
              <div className="border-b border-slate-200/80 dark:border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12">
                      {renderTabIcon(openModalTab)}
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-[#D4AF37] block truncate">
                        {activeModalCard.tag}
                      </span>
                      <h3
                        id="reviews-modal-title"
                        className="font-heading text-base sm:text-xl font-bold text-slate-900 dark:text-white truncate"
                      >
                        {activeModalCard.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenModalTab(null)}
                    aria-label={t.reviewsSection.closePreview}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Горизонтальная панель переключения вкладок внутри окна */}
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {t.reviewsSection.cards.map((tabCard) => {
                    const active = openModalTab === tabCard.kind;
                    return (
                      <button
                        key={tabCard.kind}
                        type="button"
                        onClick={() => setOpenModalTab(tabCard.kind)}
                        className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? "border-[#D4AF37] bg-[#D4AF37]/18 text-amber-800 dark:text-[#F5B041]"
                            : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121824] text-slate-600 dark:text-slate-300 hover:border-[#D4AF37]/50"
                        }`}
                      >
                        {renderTabIcon(tabCard.kind, "h-3.5 w-3.5")}
                        <span className="whitespace-nowrap">{tabCard.tag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Прокручиваемое содержимое модального окна */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {openModalTab === "text" &&
                  (TEXT_REVIEWS.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {TEXT_REVIEWS.map((item) => {
                        const mediaIdx = activeLightboxItems.findIndex(
                          (m) => m.id === item.id
                        );
                        return (
                          <div
                            key={item.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12 bg-slate-50/80 dark:bg-[#0F141F]/90 shadow-lg transition hover:border-[#D4AF37]/55"
                          >
                            {item.image && mediaIdx >= 0 && (
                              <button
                                type="button"
                                onClick={() => setLightboxIndex(mediaIdx)}
                                className="relative flex h-80 sm:h-96 w-full items-center justify-center overflow-hidden bg-[#05070B] p-2 cursor-zoom-in"
                                aria-label={`${item.author[lang]} — ${t.reviewsSection.clickToZoom}`}
                              >
                                <img
                                  src={assetPath(item.image)}
                                  alt={item.author[lang]}
                                  loading="lazy"
                                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                                  <ZoomIn className="h-3.5 w-3.5 text-[#D4AF37]" />
                                  <span>{t.reviewsSection.clickToZoom}</span>
                                </span>
                              </button>
                            )}

                            <div className="p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-[#D4AF37]">
                                  {item.badge[lang]}
                                </span>
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                  {item.role[lang]}
                                </span>
                              </div>
                              <h4 className="mt-3 font-heading text-base font-bold text-slate-900 dark:text-white">
                                {item.author[lang]}
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                {item.quote[lang]}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#0F141F]/70 p-8 sm:p-10 text-center">
                      <MessageSquareQuote className="mx-auto h-10 w-10 text-amber-600 dark:text-[#D4AF37]" />
                      <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                        {t.reviewsSection.textSoonNote}
                      </p>
                      <a
                        href={siteConfig.socials.telegram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
                      >
                        <Send className="h-4 w-4 shrink-0" />
                        <span>{t.reviewsSection.ctaBtn}</span>
                      </a>
                    </div>
                  ))}

                {openModalTab === "screenshot" && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {SCREENSHOT_REVIEWS.map((item, idx) => (
                      <div
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12 bg-slate-50/80 dark:bg-[#0F141F]/90 shadow-lg transition hover:border-sky-400/55"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="relative flex h-72 sm:h-80 w-full items-center justify-center overflow-hidden bg-[#05070B] p-2 cursor-zoom-in"
                          aria-label={`${item.title[lang]} — ${t.reviewsSection.clickToZoom}`}
                        >
                          <img
                            src={assetPath(item.image)}
                            alt={item.title[lang]}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute left-3 top-3 rounded-md border border-sky-400/35 bg-black/80 px-2 py-0.5 font-mono text-[10px] font-bold text-[#38BDF8] backdrop-blur-md">
                            {item.tag}
                          </span>
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                            <ZoomIn className="h-3.5 w-3.5 text-[#D4AF37]" />
                            <span>{t.reviewsSection.clickToZoom}</span>
                          </span>
                        </button>

                        <div className="p-4 border-t border-slate-200/80 dark:border-white/10">
                          <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                            {item.title[lang]}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {item.caption[lang]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {openModalTab === "video" && (
                  <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#0F141F]/70 p-8 sm:p-10 text-center">
                    <PlayCircle className="mx-auto h-10 w-10 text-rose-500 dark:text-[#FF3D57]" />
                    <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                      {t.reviewsSection.videoSoonNote}
                    </p>
                    <a
                      href={siteConfig.socials.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
                    >
                      <Send className="h-4 w-4 shrink-0" />
                      <span>{t.reviewsSection.ctaBtn}</span>
                    </a>
                  </div>
                )}

                {openModalTab === "story" && (
                  <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#0F141F]/70 p-8 sm:p-10 text-center">
                    <BookOpen className="mx-auto h-10 w-10 text-emerald-500 dark:text-[#00E676]" />
                    <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200">
                      {t.reviewsSection.storySoonNote}
                    </p>
                    <a
                      href={siteConfig.socials.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
                    >
                      <Send className="h-4 w-4 shrink-0" />
                      <span>{t.reviewsSection.ctaBtn}</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Полноэкранный Lightbox для увеличения скриншотов и фото */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
            style={{
              paddingTop: "max(16px, env(safe-area-inset-top))",
              paddingBottom: "max(16px, env(safe-area-inset-bottom))",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0E14] shadow-2xl"
            >
              {/* Верхняя панель Lightbox */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold text-[#D4AF37] uppercase block truncate">
                    {activeLightboxItem.tag} • {lightboxIndex + 1} /{" "}
                    {activeLightboxItems.length}
                  </span>
                  <h4 className="font-heading text-sm sm:text-base font-bold truncate">
                    {activeLightboxItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={t.reviewsSection.closePreview}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-[#D4AF37] hover:text-white transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Изображение */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#05070B] p-2 sm:p-4">
                <img
                  src={assetPath(activeLightboxItem.image)}
                  alt={activeLightboxItem.title}
                  className="max-h-[68dvh] w-auto max-w-full rounded-lg object-contain"
                />

                {activeLightboxItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + activeLightboxItems.length) %
                            activeLightboxItems.length
                        )
                      }
                      aria-label="Previous"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-[#D4AF37] transition cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % activeLightboxItems.length
                        )
                      }
                      aria-label="Next"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-[#D4AF37] transition cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Подпись внизу */}
              <div className="border-t border-white/10 px-4 py-3 text-xs sm:text-sm text-slate-300">
                {activeLightboxItem.caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
