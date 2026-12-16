"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/config/navigation";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";

export default function FloatingSectionNav({
  onOpenProducts,
}: {
  onOpenProducts?: () => void;
}) {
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
      setVisible(window.scrollY > 240);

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
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="hidden 2xl:flex fixed right-2 top-1/2 -translate-y-1/2 z-40 w-8 flex-col items-center gap-2 rounded-full border border-slate-200/35 dark:border-white/10 bg-white/30 dark:bg-[#07090E]/35 py-2.5 backdrop-blur-md opacity-40 hover:opacity-95 transition-opacity duration-300"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            const isSignals = item.key === "signals";
            const isCopy = item.key === "copyTrading";
            const isProducts = item.key === "products";

            return (
              <a
                key={item.id}
                href={item.href}
                aria-label={item.label}
                onClick={
                  isProducts
                    ? (e) => {
                        e.preventDefault();
                        onOpenProducts?.();
                      }
                    : undefined
                }
                className="group relative flex h-5 w-5 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isSignals
                      ? isActive
                        ? "h-2.5 w-2.5 bg-[#00E676] shadow-[0_0_10px_rgba(0,230,118,0.85)]"
                        : "h-2 w-2 bg-emerald-500/80 dark:bg-[#00E676]/80 group-hover:scale-125"
                      : isCopy
                      ? isActive
                        ? "h-2.5 w-2.5 bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.85)]"
                        : "h-2 w-2 bg-sky-500/80 dark:bg-[#38BDF8]/80 group-hover:scale-125"
                      : isActive
                      ? "h-2.5 w-2.5 bg-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.75)]"
                      : "h-1.5 w-1.5 bg-slate-400/70 dark:bg-white/35 group-hover:scale-125 group-hover:bg-[#D4AF37]"
                  }`}
                />
                {/* Всплывающая подпись слева только при наведении */}
                <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-lg border border-slate-200/80 dark:border-white/12 bg-white/95 dark:bg-[#0F141F]/95 px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100 opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100">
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
