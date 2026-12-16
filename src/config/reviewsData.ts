import type { Language } from "@/context/AppSettingsContext";

export interface TextReviewItem {
  id: string;
  image?: string;
  author: Record<Language, string>;
  role: Record<Language, string>;
  quote: Record<Language, string>;
  badge: Record<Language, string>;
}

export interface ScreenshotReviewItem {
  id: string;
  image: string;
  tag: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export const TEXT_REVIEWS: TextReviewItem[] = [];

export const SCREENSHOT_REVIEWS: ScreenshotReviewItem[] = [
  {
    id: "xauusd-sell",
    image: "/reviews/screenshots/trade-xauusd-sell.jpg",
    tag: "XAU/USD • SELL STOP",
    title: {
      ru: "Сделка XAU/USD SELL STOP",
      en: "XAU/USD SELL STOP Setup",
      tr: "XAU/USD SELL STOP İşlemi",
      es: "Operación XAU/USD SELL STOP",
    },
    caption: {
      ru: "Ордер XAUUSD SELL STOP с указанием Stop-Loss, Take-Profit и комментарием по объёму.",
      en: "XAUUSD SELL STOP order with Stop-Loss, Take-Profit levels, and position-sizing note.",
      tr: "Stop-Loss, Take-Profit ve hacim notuyla XAUUSD SELL STOP emri.",
      es: "Orden XAUUSD SELL STOP con Stop-Loss, Take-Profit y nota de gestión de volumen.",
    },
  },
  {
    id: "xauusd-buy",
    image: "/reviews/screenshots/trade-xauusd-buy.jpg",
    tag: "XAU/USD • BUY STOP",
    title: {
      ru: "Сделка XAU/USD BUY STOP (H1 / H4)",
      en: "XAU/USD BUY STOP Setup (H1 / H4)",
      tr: "XAU/USD BUY STOP İşlemi (H1 / H4)",
      es: "Operación XAU/USD BUY STOP (H1 / H4)",
    },
    caption: {
      ru: "Отработка паттерна поддержки по H1 и основной тенденции H4 с трейлинг-стопом 250 п.",
      en: "Support pattern setup across H1 correction and H4 trend with 250-point trailing stop.",
      tr: "H1 ve ana H4 trendine göre 250 puan trailing stop ile işlem kurulumu.",
      es: "Escenario sobre patrón de soporte en H1 y tendencia H4 con trailing stop de 250 pts.",
    },
  },
  {
    id: "eurusd-buy",
    image: "/reviews/screenshots/trade-eurusd-buy.jpg",
    tag: "EUR/USD • BUY STOP",
    title: {
      ru: "Сделка EUR/USD BUY STOP (Опционы + D1)",
      en: "EUR/USD BUY STOP (Options + D1)",
      tr: "EUR/USD BUY STOP (Opsiyon + D1)",
      es: "EUR/USD BUY STOP (Opciones + D1)",
    },
    caption: {
      ru: "Торговая идея на новости по уровню опционов и конвергенции на D1.",
      en: "News-driven setup aligned with options level and D1 convergence.",
      tr: "Haber akışı, opsiyon seviyesi ve D1 uyumu ile oluşturulan işlem fikri.",
      es: "Escenario con noticias alineado a nivel de opciones y convergencia en D1.",
    },
  },
  {
    id: "usdchf-buy",
    image: "/reviews/screenshots/trade-usdchf-buy.png",
    tag: "USD/CHF • BUY",
    title: {
      ru: "Позиция USD/CHF BUY в терминале",
      en: "USD/CHF BUY Live Terminal Position",
      tr: "USD/CHF BUY Terminal Pozisyonu",
      es: "Posición USD/CHF BUY en Terminal",
    },
    caption: {
      ru: "Открытая позиция USDCHF с установленным защитным Stop-Loss 0.86490.",
      en: "Open USDCHF position protected with Stop-Loss at 0.86490.",
      tr: "0.86490 Stop-Loss korumalı açık USDCHF pozisyonu.",
      es: "Posición abierta en USDCHF protegida con Stop-Loss en 0.86490.",
    },
  },
  {
    id: "chat-intraday",
    image: "/reviews/screenshots/chat-intraday-signals.jpg",
    tag: "TELEGRAM • INTRA DAY",
    title: {
      ru: "Telegram-группа INTRA DAY TRADING",
      en: "Telegram Group: INTRA DAY TRADING",
      tr: "Telegram Grubu: INTRA DAY TRADING",
      es: "Grupo Telegram: INTRA DAY TRADING",
    },
    caption: {
      ru: "Сопровождение сигналов в реальном времени: перевод Stop-Loss в безубыток по EUR/USD, GBP/USD и XAU/USD.",
      en: "Live trade management in Telegram: moving Stop-Loss to breakeven on EUR/USD, GBP/USD, and XAU/USD.",
      tr: "Telegram'da anlık işlem takibi: EUR/USD, GBP/USD ve XAU/USD için başabaş güncellemeleri.",
      es: "Seguimiento en vivo en Telegram: ajuste de Stop-Loss a breakeven en EUR/USD, GBP/USD y XAU/USD.",
    },
  },
  {
    id: "chat-streams",
    image: "/reviews/screenshots/chat-streams-nfp.jpg",
    tag: "TELEGRAM • СТРИМЫ",
    title: {
      ru: "Онлайн-стримы, NFP и Zoom-разборы",
      en: "Live Streams, NFP & Zoom Clinics",
      tr: "Canlı Yayınlar, NFP ve Zoom Analizleri",
      es: "Directos, NFP y Sesiones Zoom",
    },
    caption: {
      ru: "Публикация расписания прямых эфиров, торговли на новостях NFP в США и ссылок на Zoom-сессии.",
      en: "Schedule of live streams, US Nonfarm Payrolls (NFP) trading, and Zoom community sessions.",
      tr: "Canlı yayın takvimi, ABD NFP haber işlemleri ve Zoom oturumu paylaşımları.",
      es: "Calendario de directos, operativa en NFP de EE. UU. y sesiones de análisis en Zoom.",
    },
  },
];
