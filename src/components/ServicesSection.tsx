"use client";

import React from "react";
import { Layers } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import RevealOnScroll from "@/components/RevealOnScroll";
import EducationSection from "@/components/EducationSection";
import SignalsSection from "@/components/SignalsSection";

export default function ServicesSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <section className="relative bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="blur">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-white/88 dark:bg-[#0F141F]/88 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-700 dark:text-[#00E676] backdrop-blur-md">
              <Layers className="h-3.5 w-3.5" />
              {t.services.badge}
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {t.services.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <EducationSection />
        <SignalsSection />
      </div>
    </section>
  );
}
