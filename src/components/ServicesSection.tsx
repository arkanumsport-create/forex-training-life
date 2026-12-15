"use client";

import React from "react";
import { Layers } from "lucide-react";
import { useAppSettings } from "@/context/AppSettingsContext";
import { getT } from "@/config/translations";
import AnimatedSectionHeader from "@/components/AnimatedSectionHeader";
import EducationSection from "@/components/EducationSection";
import SignalsSection from "@/components/SignalsSection";

export default function ServicesSection() {
  const { lang } = useAppSettings();
  const t = getT(lang);

  return (
    <section className="relative bg-transparent py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeader
          badge={t.services.badge}
          badgeIcon={<Layers className="h-3.5 w-3.5" />}
          badgeTone="green"
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <EducationSection />
        <SignalsSection />
      </div>
    </section>
  );
}
