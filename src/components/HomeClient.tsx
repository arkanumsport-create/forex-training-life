"use client";

import React, { useEffect, useRef, useState } from "react";
import IntroPreloader from "@/components/IntroPreloader";
import Navbar from "@/components/Navbar";
import FloatingSectionNav from "@/components/FloatingSectionNav";
import HeroAnimated from "@/components/HeroAnimated";
import AboutTrader from "@/components/AboutTrader";
import ServicesSection from "@/components/ServicesSection";
import WeeklyReviews from "@/components/WeeklyReviews";
import ReviewsSection from "@/components/ReviewsSection";
import PricingCards from "@/components/PricingCards";
import Footer from "@/components/Footer";
import { assetPath } from "@/config/siteConfig";

export default function HomeClient() {
  const [introDone, setIntroDone] = useState(false);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.play().catch(() => {});
  }, [introDone]);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-white transition-colors">
      {/* Живой глобальный видео-фон графика (фиксирован на весь сайт) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <video
          ref={bgVideoRef}
          src={assetPath("/videos/hero-chart-bg.mp4")}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover opacity-55 dark:opacity-50"
        />
        {/* Полупрозрачная вуаль под Светлую и Тёмную тему для 100% читаемости текста на всей странице */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/78 via-slate-50/84 to-white/90 dark:from-[#07090F]/72 dark:via-[#0B0E14]/76 dark:to-[#07090F]/86" />
      </div>

      {/* Передний слой контента */}
      <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip">
        {/* Полноэкранная видео-заставка Быка и Медведя */}
        <IntroPreloader onComplete={() => setIntroDone(true)} />

        {/* Шапка сайта с выбором 4 языков, флагами, темами и вкладкой Отзывы */}
        <Navbar />

        {/* Органичная плавающая навигация по разделам на ПК */}
        <FloatingSectionNav />

        {/* Основной контент */}
        <main className="flex-1">
          <HeroAnimated />
          <AboutTrader />
          <ServicesSection />
          <WeeklyReviews />
          <ReviewsSection />
          <PricingCards />
        </main>

        <Footer />
      </div>
    </div>
  );
}
