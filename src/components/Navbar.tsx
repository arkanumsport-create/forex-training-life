"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Menu,
  X,
  Send,
  Youtube,
  Instagram,
  CheckCircle2,
  Sun,
  Moon,
  ChevronDown,
  Check,
  Compass,
  GraduationCap,
  Radio,
  Copy,
  MessageSquareQuote,
  Mail,
} from "lucide-react";
import { siteConfig, assetPath } from "@/config/siteConfig";
import { NAV_ITEMS, NavItemConfig } from "@/config/navigation";
import { usePWAInstall } from "@/context/PWAInstallContext";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import { FlagIcon, LANGUAGE_OPTIONS } from "@/components/FlagIcon";

export function NavSectionIcon({
  icon,
  className = "h-4 w-4 shrink-0",
}: {
  icon: NavItemConfig["icon"];
  className?: string;
}) {
  switch (icon) {
    case "compass":
      return <Compass className={className} />;
    case "graduation":
      return <GraduationCap className={className} />;
    case "radio":
      return <Radio className={className} />;
    case "copy":
      return <Copy className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    case "reviews":
      return <MessageSquareQuote className={className} />;
    case "mail":
      return <Mail className={className} />;
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileLangExpanded, setMobileLangExpanded] = useState(false);

  const langDropdownRef = useRef<HTMLDivElement | null>(null);
  const { triggerInstall, isStandalone } = usePWAInstall();
  const { lang, setLang, theme, toggleTheme } = useAppSettings();
  const t = getT(lang);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0];

  const navLinks = NAV_ITEMS.map((item) => ({
    ...item,
    label: t.nav[item.key],
  }));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const viewportMid = window.innerHeight * 0.4;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= viewportMid) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 dark:border-white/10 bg-white/92 dark:bg-[#07090E]/92 backdrop-blur-xl shadow-sm dark:shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
            : "border-b border-slate-200/60 dark:border-white/8 bg-white/80 dark:bg-[#07090E]/78 backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Слева: Логотип и бренд */}
          <a href="#" className="group flex flex-1 xl:flex-none items-center gap-2.5 min-w-0">
            <div className="relative shrink-0">
              <img
                src={assetPath("/logo.png")}
                alt={siteConfig.name}
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-[#D4AF37]/60 object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#07090E] bg-[#00E676]" />
            </div>
            <div className="min-w-0">
              <span className="block font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white truncate">
                ForexTraining <span className="text-amber-600 dark:text-[#D4AF37]">Life</span>
              </span>
              <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {t.nav.subtitle}
              </span>
            </div>
          </a>

          {/* Центр: Навигация на ПК (фиксированная геометрия без сдвигов между языками) */}
          <nav className="hidden xl:flex items-center gap-1 min-w-0">
            {navLinks.map((item) => {
              const isActive = scrolled && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "text-amber-700 dark:text-[#F5B041]"
                      : "text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#38BDF8]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Справа (планшет и ПК): Язык (фиксированная ширина) + Тема + Соцсети + Компактный PWA-значок */}
          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                className="flex h-8 w-[76px] items-center justify-between gap-1.5 rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100/80 dark:bg-[#0F141F]/90 px-2 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-[#D4AF37] transition cursor-pointer"
              >
                <FlagIcon lang={lang} className="h-3.5 w-5 rounded-[2px] shrink-0" />
                <span className="font-mono text-[11px]">{currentLangOption.short}</span>
                <ChevronDown
                  className={`h-3 w-3 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 dark:border-white/12 bg-white/95 dark:bg-[#0F141F]/95 p-1.5 backdrop-blur-xl shadow-2xl z-50"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === lang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLang(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? "bg-amber-500/15 dark:bg-[#D4AF37]/20 text-amber-700 dark:text-[#F5B041]"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="w-3.5 shrink-0 flex items-center justify-center">
                            {selected && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="truncate">{opt.label}</span>
                        </span>
                        <FlagIcon lang={opt.code} className="h-3.5 w-5 rounded-[2px] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? t.nav.lightTheme : t.nav.darkTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100/80 dark:bg-[#0F141F]/90 text-slate-700 dark:text-[#D4AF37] hover:border-[#D4AF37] transition cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4 text-slate-800" />
              )}
            </button>

            <a
              href={siteConfig.socials.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Telegram ${siteConfig.socials.telegram.handle}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/35 bg-sky-500/10 text-sky-600 dark:text-[#38BDF8] hover:bg-sky-500/20 transition"
              aria-label="Telegram"
            >
              <Send className="h-3.5 w-3.5" />
            </a>

            <a
              href={siteConfig.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`YouTube ${siteConfig.socials.youtube.handle}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 text-rose-600 dark:text-[#FF3D57] hover:bg-rose-500/20 transition"
              aria-label="YouTube"
            >
              <Youtube className="h-3.5 w-3.5" />
            </a>

            <a
              href={siteConfig.socials.instagram.url}
              target={siteConfig.socials.instagram.url.startsWith("http") ? "_blank" : undefined}
              rel={
                siteConfig.socials.instagram.url.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              title="Instagram ForexTraining Life"
              className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg border border-pink-500/35 bg-pink-500/10 text-pink-600 dark:text-pink-400 hover:bg-pink-500/20 transition"
              aria-label="Instagram"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>

            {/* Компактный премиальный значок PWA (уменьшен на ~25%) */}
            <button
              type="button"
              onClick={triggerInstall}
              title={isStandalone ? t.nav.pwaActive : t.nav.installMobile}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/15 dark:bg-[#D4AF37]/15 px-2.5 text-[11px] font-bold text-amber-800 dark:text-[#F5B041] hover:bg-[#D4AF37] hover:text-[#07090E] transition cursor-pointer shrink-0"
            >
              {isStandalone ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00E676] shrink-0" />
                  <span>{t.nav.pwaActive}</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.nav.installApp}</span>
                </>
              )}
            </button>

            {/* Кнопка открытия Sidebar-меню на планшетах (md..lg) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex xl:hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100/80 dark:bg-[#0F141F]/90 text-slate-800 dark:text-slate-100 cursor-pointer"
              aria-label={t.nav.menuTitle}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* Мобильные кнопки управления (< md) */}
          <div className="flex items-center gap-1.5 md:hidden shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(true);
                setMobileLangExpanded(true);
              }}
              className="flex h-9 w-[66px] items-center justify-between rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100 dark:bg-[#0F141F] px-2 text-xs font-bold text-slate-900 dark:text-white"
              aria-label={t.nav.languageLabel}
            >
              <FlagIcon lang={lang} className="h-3.5 w-5 rounded-[2px] shrink-0" />
              <span className="font-mono text-[11px]">{currentLangOption.short}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100 dark:bg-[#0F141F] text-slate-800 dark:text-[#D4AF37]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/90 dark:border-white/12 bg-slate-100 dark:bg-[#0F141F] text-slate-900 dark:text-slate-100"
              aria-label={t.nav.menuTitle}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Мобильный / Планшетный Slide-Over Sidebar с Safe Area и стабильной мультиязычной геометрией */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[120] xl:hidden">
            {/* Затемненный фон — закрытие по клику вне меню */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Панель Sidebar справа */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menuTitle}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              style={{
                paddingTop: "max(16px, env(safe-area-inset-top))",
                paddingBottom: "max(20px, env(safe-area-inset-bottom))",
                paddingRight: "max(16px, env(safe-area-inset-right))",
              }}
              className="fixed top-0 right-0 bottom-0 flex h-[100dvh] w-[304px] max-w-[86vw] flex-col justify-between border-l border-slate-200 dark:border-white/12 bg-white dark:bg-[#0B0E14] pl-4 shadow-2xl overflow-y-auto"
            >
              <div>
                {/* Заголовок Sidebar */}
                <div className="flex h-12 items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={assetPath("/logo.png")}
                      alt={siteConfig.name}
                      className="h-8 w-8 rounded-lg border border-[#D4AF37]/60 object-cover shrink-0"
                    />
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                      {t.nav.menuTitle}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={t.nav.closeMenu}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#131926] text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Фиксированная структура пунктов меню: одинаковая высота (h-11), единые иконки (16px), одинаковые отступы */}
                <nav className="mt-4 flex flex-col gap-1">
                  {navLinks.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`relative flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors ${
                          isActive
                            ? "bg-amber-500/12 dark:bg-[#D4AF37]/15 text-amber-700 dark:text-[#F5B041]"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                        }`}
                      >
                        <span
                          className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full transition-opacity ${
                            isActive ? "bg-[#D4AF37] opacity-100" : "opacity-0"
                          }`}
                        />
                        <NavSectionIcon
                          icon={item.icon}
                          className={`h-4 w-4 shrink-0 ${
                            isActive
                              ? "text-amber-600 dark:text-[#D4AF37]"
                              : "text-slate-400 dark:text-slate-500"
                          }`}
                        />
                        <span className="truncate flex-1">{item.label}</span>
                      </a>
                    );
                  })}
                </nav>

                {/* Переключатель языков с флагами */}
                <div className="mt-4 border-t border-slate-200 dark:border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setMobileLangExpanded((prev) => !prev)}
                    className="flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#131926] px-3 text-sm font-semibold text-slate-900 dark:text-white"
                  >
                    <span className="truncate">{t.nav.languageLabel}</span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {currentLangOption.label}
                      </span>
                      <FlagIcon lang={lang} className="h-3.5 w-5 rounded-[2px] shrink-0" />
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          mobileLangExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {mobileLangExpanded && (
                    <div className="mt-2 grid grid-cols-1 gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#131926]/80 p-1.5">
                      {LANGUAGE_OPTIONS.map((opt) => {
                        const selected = opt.code === lang;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => {
                              setLang(opt.code);
                              setMobileLangExpanded(false);
                            }}
                            className={`flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-xs font-semibold transition ${
                              selected
                                ? "bg-amber-500/15 dark:bg-[#D4AF37]/20 text-amber-700 dark:text-[#F5B041]"
                                : "text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/5"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className="w-3.5 shrink-0 flex items-center justify-center">
                                {selected && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <span className="truncate">{opt.label}</span>
                            </span>
                            <FlagIcon lang={opt.code} className="h-3.5 w-5 rounded-[2px] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Нижний блок Sidebar: соцсети и компактная кнопка PWA */}
              <div className="mt-5 border-t border-slate-200 dark:border-white/10 pt-4 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={siteConfig.socials.telegram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/10 text-xs font-bold text-sky-600 dark:text-[#38BDF8]"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" />
                    <span>TG</span>
                  </a>
                  <a
                    href={siteConfig.socials.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 text-xs font-bold text-rose-600 dark:text-[#FF3D57]"
                  >
                    <Youtube className="h-4 w-4 shrink-0" />
                    <span>YT</span>
                  </a>
                  <a
                    href={siteConfig.socials.instagram.url}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-pink-500/35 bg-pink-500/10 text-xs font-bold text-pink-600 dark:text-pink-400"
                  >
                    <Instagram className="h-4 w-4 shrink-0" />
                    <span>IG</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    triggerInstall();
                  }}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37] to-[#F5B041] px-3 py-2 text-xs font-bold text-[#07090E] shadow-md"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.nav.installMobile}</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
