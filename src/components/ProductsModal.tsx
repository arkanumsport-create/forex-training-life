"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Send,
  ExternalLink,
  Package,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

interface ProductsModalProps {
  open: boolean;
  onClose: () => void;
}

function RobotCircleEmblem() {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#38BDF8]/75 bg-gradient-to-br from-[#38BDF8]/25 via-sky-500/10 to-[#0B0E14] shadow-[0_0_26px_rgba(56,189,248,0.4)]">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="h-9 w-9"
        aria-hidden="true"
      >
        <path
          d="M24 7V13"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="6.5" r="2.3" fill="#00E676" />
        <rect x="8.5" y="21" width="3.5" height="9" rx="1.5" fill="#38BDF8" />
        <rect x="36" y="21" width="3.5" height="9" rx="1.5" fill="#38BDF8" />
        <rect
          x="12.5"
          y="13.5"
          width="23"
          height="22"
          rx="6"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="2.2"
        />
        <rect
          x="16"
          y="19"
          width="16"
          height="7"
          rx="3"
          fill="#070B12"
          stroke="#38BDF8"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle cx="20.2" cy="22.5" r="2" fill="#00E676" />
        <circle cx="27.8" cy="22.5" r="2" fill="#38BDF8" />
        <path
          d="M18.5 30.5H29.5"
          stroke="#D4AF37"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function ProductsModal({ open, onClose }: ProductsModalProps) {
  const { lang } = useAppSettings();
  const t = getT(lang);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[155] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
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
            aria-labelledby="products-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/15 bg-white/95 dark:bg-[#0B0E14]/96 text-slate-900 dark:text-slate-100 shadow-2xl"
          >
            {/* Шапка модального окна */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-[#D4AF37]">
                  <Package className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.productsModal.badge}</span>
                </span>
                <h2
                  id="products-modal-title"
                  className="mt-2 font-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white"
                >
                  {t.productsModal.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {t.productsModal.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.productsModal.closeLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Прокручиваемое тело с 3 продуктами */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Продукт 1: ForexTraining Life Indicator с логотипом сайта */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/35 bg-slate-50/90 dark:bg-[#0F141F]/90 p-5 sm:p-6 shadow-xl">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D4AF37]/75 bg-[#0B0E14] shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                        <img
                          src={assetPath("/logo.png")}
                          alt={t.productsModal.indicator.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block rounded-md border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:text-[#D4AF37]">
                          {t.productsModal.indicator.tag}
                        </span>
                        <h3 className="mt-2 font-heading text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                          {t.productsModal.indicator.name}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {t.productsModal.indicator.storyParagraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-slate-200/80 dark:border-white/10 pt-4">
                      {t.productsModal.indicator.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-[#D4AF37]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={siteConfig.socials.telegramPersonal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-4 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>{t.productsModal.indicator.ctaLabel}</span>
                  </a>
                </div>

                {/* Продукт 2: VitaNext AI TradeBot */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/35 bg-slate-50/90 dark:bg-[#0F141F]/90 p-5 sm:p-6 shadow-xl">
                  <div>
                    <div className="flex items-start gap-4">
                      <RobotCircleEmblem />
                      <div className="min-w-0">
                        <span className="inline-block rounded-md border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-[#38BDF8]">
                          {t.productsModal.bot.tag}
                        </span>
                        <h3 className="mt-2 font-heading text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                          {t.productsModal.bot.name}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {t.productsModal.bot.storyParagraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-slate-200/80 dark:border-white/10 pt-4">
                      {t.productsModal.bot.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-[#38BDF8]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={siteConfig.socials.telegramCopyTrading.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-sky-400 px-4 text-xs sm:text-sm font-bold text-[#07090E] shadow-md hover:brightness-105 transition"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>{t.productsModal.bot.ctaLabel}</span>
                  </a>
                </div>
              </div>

              {/* Продукт 3: Калькулятор лота TradeSize с логотипом TradeSize и подписью VitaNeX Digital Studio */}
              <a
                href={siteConfig.products.tradeSizeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.06] dark:bg-[#0F141F]/90 p-5 sm:p-6 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00E676] hover:shadow-[0_12px_32px_rgba(0,230,118,0.18)]"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-500/70 bg-[#0B0F14] shadow-[0_0_24px_rgba(0,230,118,0.3)]">
                      <img
                        src={assetPath("/logos/tradesize-logo.webp")}
                        alt="TradeSize"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block rounded-md border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E676]">
                        {t.productsModal.calculator.tag}
                      </span>
                      <h3 className="mt-1.5 font-heading text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#00E676] transition-colors">
                        {t.productsModal.calculator.name}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {t.productsModal.calculator.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                        {t.productsModal.calculator.features.map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#00E676]" />
                            <span>{feat}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E676] to-emerald-400 px-5 text-xs sm:text-sm font-bold text-[#07090E] shadow-md group-hover:brightness-105 transition">
                    <span>{t.productsModal.calculator.ctaLabel}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </span>
                </div>

                {/* Подпись под калькулятором: VitaNeX Digital Studio + ForexTraining Life с маленькими логотипами */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-emerald-500/20 pt-3 text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300">
                  <div className="flex items-center -space-x-1.5 shrink-0">
                    <img
                      src={assetPath("/logos/vitanex-studio.jpg")}
                      alt="VitaNeX Digital Studio"
                      className="h-5 w-5 rounded-full border border-sky-400/60 object-cover bg-[#07090E]"
                    />
                    <img
                      src={assetPath("/logo.png")}
                      alt="ForexTraining Life"
                      className="h-5 w-5 rounded-full border border-[#D4AF37]/70 object-cover bg-[#07090E]"
                    />
                  </div>
                  <span>{t.productsModal.calculator.madeByNote}</span>
                </div>
              </a>
            </div>

            {/* Нижний колонтитул окна «Наши продукты» с логотипом VitaNeX Digital Studio */}
            <div className="flex items-center justify-center sm:justify-between gap-3 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-[#07090E]/80 px-5 py-3 sm:px-7">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <img
                  src={assetPath("/logos/vitanex-studio.jpg")}
                  alt="VitaNeX Digital Studio"
                  className="h-6 w-6 rounded-full border border-sky-400/60 object-cover shadow-sm shrink-0 bg-[#07090E]"
                />
                <span>{t.productsModal.studioCredit}</span>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                ForexTraining Life Ecosystem
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
