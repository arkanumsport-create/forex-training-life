"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import IntroPreloader from "@/components/IntroPreloader";
import {
  ScrollProgressBar,
  BackToTopButton,
} from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import FloatingSectionNav from "@/components/FloatingSectionNav";
import HeroAnimated from "@/components/HeroAnimated";
import TradingViewTerminal from "@/components/TradingViewTerminal";
import AboutTrader from "@/components/AboutTrader";
import ServicesSection from "@/components/ServicesSection";
import WeeklyReviews from "@/components/WeeklyReviews";
import ReviewsSection from "@/components/ReviewsSection";
import PricingCards from "@/components/PricingCards";
import ProductsModal from "@/components/ProductsModal";
import Footer from "@/components/Footer";
import { assetPath } from "@/config/siteConfig";

export default function HomeClient() {
  const [introDone, setIntroDone] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [selectedTvSymbol, setSelectedTvSymbol] = useState("OANDA:XAUUSD");
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (window.location.hash === "#products") {
      setProductsOpen(true);
    }
  }, []);

  useEffect(() => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.play().catch(() => {});
  }, [introDone]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#07090E] text-slate-900 dark:text-slate-100 transition-colors">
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
            className="h-full w-full object-cover opacity-65 dark:opacity-60"
          />
          {/* Полупрозрачная прослойка под Светлую и Тёмную тему по всей странице */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-slate-50/74 to-white/80 dark:from-[#07090E]/54 dark:via-[#0B0E14]/58 dark:to-[#07090E]/68" />
        </div>

        {/* Индикатор прогресса прокрутки */}
        <ScrollProgressBar />

        {/* Передний слой контента */}
        <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip">
          {/* Полноэкранная видео-заставка Быка и Медведя */}
          <IntroPreloader onComplete={() => setIntroDone(true)} />

          {/* Шапка и мобильный/планшетный Sidebar с Safe Area */}
          <Navbar onOpenProducts={() => setProductsOpen(true)} />

          {/* Фиксированный боковой Sidebar на широких мониторах */}
          <FloatingSectionNav onOpenProducts={() => setProductsOpen(true)} />

          {/* Основной контент */}
          <main className="flex-1">
            <HeroAnimated onSelectChartSymbol={setSelectedTvSymbol} />
            <TradingViewTerminal
              selectedSymbol={selectedTvSymbol}
              onSelectSymbol={setSelectedTvSymbol}
            />
            <AboutTrader />
            <ServicesSection />
            <WeeklyReviews />
            <ReviewsSection />
            <PricingCards />
          </main>

          <Footer onOpenProducts={() => setProductsOpen(true)} />
        </div>

        {/* Отдельное окно «Наши продукты» */}
        <ProductsModal
          open={productsOpen}
          onClose={() => setProductsOpen(false)}
        />

        {/* Кнопка быстрого возврата наверх */}
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
