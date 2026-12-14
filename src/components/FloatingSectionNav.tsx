"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

export default function FloatingSectionNav() {
  const { lang } = useAppSettings();
  const t = getT(lang);
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("about");

  const items = [
    { id: "about", label: t.nav.about },
    { id: "education", label: t.nav.education },
    { id: "signals", label: t.nav.signals },
    { id: "market-review", label: t.nav.marketReview },
    { id: "reviews", label: t.nav.reviews },
    { id: "contacts", label: t.nav.contacts },
  ];

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 200);

      const viewportMid = window.innerHeight * 0.42;
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lang]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Section navigation"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-1.5 rounded-2xl border border-slate-200/80 dark:border-white/12 bg-white/85 dark:bg-[#0B0E14]/82 p-2 backdrop-blur-xl shadow-xl"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group flex items-center justify-end gap-2.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  isActive
                    ? "bg-amber-500/15 dark:bg-[#F5B041]/20 text-amber-700 dark:text-[#F5B041]"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span className="max-w-[140px] truncate">{item.label}</span>
                <span
                  className={`h-2 w-2 rounded-full transition-all ${
                    isActive
                      ? "scale-125 bg-amber-500 dark:bg-[#F5B041] shadow-[0_0_8px_#F5B041]"
                      : "bg-slate-300 dark:bg-white/25 group-hover:bg-amber-400"
                  }`}
                />
              </a>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
