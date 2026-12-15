"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface AnimatedSectionHeaderProps {
  badge: string;
  badgeIcon?: React.ReactNode;
  badgeTone?: "gold" | "green" | "rose" | "sky";
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

const TONE_CLASSES: Record<"gold" | "green" | "rose" | "sky", string> = {
  gold: "border-[#D4AF37]/40 text-amber-700 dark:text-[#D4AF37]",
  green: "border-emerald-500/35 text-emerald-700 dark:text-[#00E676]",
  rose: "border-rose-500/35 text-rose-600 dark:text-[#FF3D57]",
  sky: "border-sky-500/35 text-sky-700 dark:text-[#38BDF8]",
};

export default function AnimatedSectionHeader({
  badge,
  badgeIcon,
  badgeTone = "gold",
  title,
  subtitle,
  align = "center",
}: AnimatedSectionHeaderProps) {
  const prefersReduced = useReducedMotion();
  const words = title.split(" ");
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <motion.span
        initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: 10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-flex items-center gap-2 rounded-full border bg-white/82 dark:bg-[#0F141F]/78 px-3.5 py-1 text-xs font-bold tracking-wider backdrop-blur-md shadow-sm ${TONE_CLASSES[badgeTone]}`}
      >
        {badgeIcon}
        <span>{badge}</span>
      </motion.span>

      <h2
        aria-label={title}
        className={`mt-4 font-heading text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl flex flex-wrap ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 0.76, y: 20, filter: "blur(6px)" }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.44,
              delay: idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mr-[0.28em] inline-block origin-center"
          >
            {word}
          </motion.span>
        ))}
      </h2>

      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.48,
            delay: Math.min(words.length * 0.035, 0.35),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
