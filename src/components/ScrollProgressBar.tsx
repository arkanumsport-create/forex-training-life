"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      style={{ top: "env(safe-area-inset-top)" }}
      className="pointer-events-none fixed left-0 right-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#D4AF37] via-[#F5B041] to-[#38BDF8]"
      />
    </div>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const { lang } = useAppSettings();
  const t = getT(lang);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t.nav.backToTop}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.22 }}
          style={{
            bottom: "max(18px, calc(env(safe-area-inset-bottom) + 12px))",
            right: "max(16px, calc(env(safe-area-inset-right) + 12px))",
          }}
          className="fixed z-40 inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300/90 dark:border-white/15 bg-white/90 dark:bg-[#0F141F]/90 px-3.5 text-xs font-bold text-slate-800 dark:text-slate-100 shadow-lg backdrop-blur-xl hover:border-[#D4AF37] hover:text-amber-700 dark:hover:text-[#F5B041] transition cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5 text-amber-600 dark:text-[#D4AF37]" />
          <span className="hidden sm:inline">{t.nav.backToTop}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
