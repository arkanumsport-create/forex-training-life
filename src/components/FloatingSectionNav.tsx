"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/config/navigation";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import { NavSectionIcon } from "@/components/Navbar";

export default function FloatingSectionNav() {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("about");

  const items = NAV_ITEMS.map((item) => ({
    ...item,
    label: t.nav[item.key],
  }));

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);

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

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label={t.nav.menuTitle}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden 2xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 w-[212px] flex-col gap-1 rounded-2xl border border-slate-200/85 dark:border-white/10 bg-white/88 dark:bg-[#0B0E14]/86 p-2 backdrop-blur-xl shadow-xl"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-amber-800 dark:text-[#F5B041]"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-sidebar-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-amber-500/14 dark:bg-[#D4AF37]/16 border border-[#D4AF37]/30"
                  />
                )}
                <NavSectionIcon
                  icon={item.icon}
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    isActive
                      ? "text-amber-600 dark:text-[#D4AF37]"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                />
                <span className="relative z-10 flex-1 truncate text-left">
                  {item.label}
                </span>
              </a>
            );
          })}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
