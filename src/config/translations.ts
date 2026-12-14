import type { Language } from "@/context/AppSettingsContext";

export interface MarketQuote {
  symbol: string;
  label: string;
  category: "forex" | "crypto";
  price: string;
  change: string;
  isPositive: boolean;
  tvUrl: string;
  isGold?: boolean;
}

// 10 котировок: 5 основных Forex инструментов + 5 топ криптовалют со ссылками на TradingView
export const MARKET_QUOTES: MarketQuote[] = [
  {
    symbol: "XAU/USD",
    label: "Gold Spot / USD",
    category: "forex",
    price: "2,718.45",
    change: "+1.42%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=OANDA:XAUUSD",
    isGold: true,
  },
  {
    symbol: "EUR/USD",
    label: "Euro / US Dollar",
    category: "forex",
    price: "1.0548",
    change: "+0.28%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:EURUSD",
  },
  {
    symbol: "GBP/USD",
    label: "British Pound / USD",
    category: "forex",
    price: "1.2694",
    change: "-0.19%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:GBPUSD",
  },
  {
    symbol: "USD/JPY",
    label: "US Dollar / Yen",
    category: "forex",
    price: "153.82",
    change: "+0.54%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:USDJPY",
  },
  {
    symbol: "USD/CHF",
    label: "US Dollar / Franc",
    category: "forex",
    price: "0.8842",
    change: "-0.14%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:USDCHF",
  },
  {
    symbol: "BTC/USDT",
    label: "Bitcoin",
    category: "crypto",
    price: "96,420.00",
    change: "+3.85%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:BTCUSDT",
  },
  {
    symbol: "ETH/USDT",
    label: "Ethereum",
    category: "crypto",
    price: "3,485.60",
    change: "+2.14%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:ETHUSDT",
  },
  {
    symbol: "SOL/USDT",
    label: "Solana",
    category: "crypto",
    price: "242.15",
    change: "+4.62%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:SOLUSDT",
  },
  {
    symbol: "XRP/USDT",
    label: "Ripple",
    category: "crypto",
    price: "1.4820",
    change: "+6.18%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:XRPUSDT",
  },
  {
    symbol: "BNB/USDT",
    label: "BNB Chain",
    category: "crypto",
    price: "654.30",
    change: "-0.75%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:BNBUSDT",
  },
];

export interface TranslationSchema {
  intro: {
    brandName: string;
    slogan: string;
    skip: string;
    enterSite: string;
  };
  nav: {
    subtitle: string;
    about: string;
    education: string;
    signals: string;
    marketReview: string;
    reviews: string;
    contacts: string;
    installApp: string;
    pwaActive: string;
    installMobile: string;
    lightTheme: string;
    darkTheme: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    welcomeLine: string;
    animatedTitle: string;
    slogan: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { label: string; value: string }[];
    quotesPanel: {
      title: string;
      subtitle: string;
      liveBadge: string;
      tabAll: string;
      tabForex: string;
      tabCrypto: string;
      viewChart: string;
      footerNote: string;
    };
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    methodTag: string;
    authorName: string;
    authorRole: string;
    pillars: { title: string; desc: string }[];
    storyParagraphs: string[];
    counters: { value: string; label: string; accent: "gold" | "green" }[];
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    education: {
      tag: string;
      title: string;
      description: string;
      programTitle: string;
      modules: string[];
      formatTitle: string;
      formats: string[];
      ctaLabel: string;
    };
    signals: {
      tag: string;
      title: string;
      description: string;
      features: string[];
      ctaLabel: string;
      sample: {
        channelName: string;
        time: string;
        comment: string;
        status: string;
      };
    };
  };
  reviews: {
    badge: string;
    title: string;
    subtitle: string;
    newBadge: string;
    defaultBadge: string;
    viewsSuffix: string;
    watchOnYoutube: string;
  };
  reviewsSection: {
    badge: string;
    title: string;
    subtitle: string;
    comingSoonTag: string;
    cards: {
      tag: string;
      title: string;
      desc: string;
      meta: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtn: string;
  };
  footer: {
    desc: string;
    telegramTitle: string;
    youtubeTitle: string;
    instagramTitle: string;
    pwaTitle: string;
    pwaDesc: string;
    installBtn: string;
    guideBtn: string;
    riskDisclaimer: string;
    copyright: string;
  };
  pwaModal: {
    badge: string;
    title: string;
    subtitle: string;
    alreadyInstalled: string;
    iosTitle: string;
    iosStep1Title: string;
    iosStep1Desc: string;
    iosStep2Title: string;
    iosStep2Desc: string;
    otherTitle: string;
    otherStep1Title: string;
    otherStep1Desc: string;
    otherStep2Title: string;
    otherStep2Desc: string;
    closeBtn: string;
  };
}

const currentYear = new Date().getFullYear();

export const translations: Record<Language, TranslationSchema> = {
  ru: {
    intro: {
      brandName: "ForexTraining Life",
      slogan: "Торгуй и зарабатывай вместе с нами",
      skip: "Пропустить",
      enterSite: "Перейти на сайт",
    },
    nav: {
      subtitle: "Forex & Crypto Academy",
      about: "О проекте",
      education: "Обучение",
      signals: "Сигналы и Прогнозы",
      marketReview: "Обзор рынка",
      reviews: "Отзывы",
      contacts: "Контакты",
      installApp: "Установить PWA",
      pwaActive: "PWA Активно",
      installMobile: "Установить приложение на смартфон",
      lightTheme: "Светлая тема",
      darkTheme: "Тёмная тема",
      languageLabel: "Язык",
    },
    hero: {
      badge: "FOREX & CRYPTO TRADING ACADEMY • 17+ ЛЕТ ОПЫТА",
      welcomeLine: "Добро пожаловать на наш сайт",
      animatedTitle: "ForexTraining Life",
      slogan: "Торгуй и зарабатывай вместе с нами",
      subtitle:
        "Профессиональный трейдинг на рынках Forex и Криптовалют. Системный подход к анализу рыночной структуры, опционов и уровней ликвидности. Обучение осознанной торговле без иллюзий и доступ к ежедневным прогнозам и торговым сигналам.",
      primaryCta: "Получать сигналы в Telegram",
      secondaryCta: "Смотреть обзор рынка",
      highlights: [
        { label: "Фокус рынка", value: "XAU/USD • Forex • Crypto" },
        { label: "Методология", value: "Опционы + Техническая картина" },
        { label: "Аналитика", value: "Еженедельные и дневные разборы" },
      ],
      quotesPanel: {
        title: "Котировки рынка",
        subtitle: "5 Forex пар + 5 Криптовалют",
        liveBadge: "TRADINGVIEW",
        tabAll: "Все (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        viewChart: "Смотреть график",
        footerNote: "Нажмите «Смотреть график», чтобы открыть интерактивный график в TradingView",
      },
    },
    about: {
      badge: "ЭКСПЕРТИЗА И ИСТОРИЯ ПРОЕКТА",
      title: "17 лет в рынке: системный трейдинг без иллюзий",
      subtitle:
        "От первых сделок на классическом валютном рынке до создания авторской методологии анализа ликвидности, опционных уровней и риск-менеджмента.",
      methodTag: "АВТОРСКАЯ МЕТОДОЛОГИЯ",
      authorName: "Основатель ForexTraining Life",
      authorRole: "Трейдер-практик • Аналитик Forex & Crypto",
      pillars: [
        {
          title: "Опционный анализ + Техническая картина",
          desc: "Определение зон ликвидности и приоритета крупного капитала на золоте XAU/USD, валютах и крипторынке.",
        },
        {
          title: "Строгий математический риск-менеджмент",
          desc: "Защита депозита, работа с коротким стопом и каскадная фиксация прибыли с переводом в безубыток.",
        },
        {
          title: "Открытая публичная аналитика",
          desc: "Еженедельные воскресные обзоры рынка на YouTube и ежедневное ведение сценариев в Telegram.",
        },
      ],
      storyParagraphs: [
        "Трейдер-практик с 17-летним опытом реальной торговли на финансовых рынках (Forex, металлы XAU/USD, нефть WTI и Криптовалюты).",
        "За годы работы пройден полный путь от классического технического анализа до создания собственной торговой системы, объединяющей рыночную структуру, зоны ликвидности, опционный анализ и строгий математический контроль рисков.",
        "Сегодня проект ForexTraining Life — это авторский YouTube-канал с регулярными еженедельными и ежедневными обзорами рынка, а также Telegram-сообщество трейдеров с торговыми идеями, сигналами и практическим обучением.",
      ],
      counters: [
        { value: "17+", label: "Лет практики в рынке", accent: "gold" },
        { value: "Forex & Crypto", label: "Ключевые рынки и XAU/USD", accent: "green" },
        { value: "Weekly & Daily", label: "Еженедельные видеоразборы", accent: "green" },
        { value: "24/7", label: "Поддержка Telegram-комьюнити", accent: "gold" },
      ],
    },
    services: {
      badge: "НАПРАВЛЕНИЯ РАБОТЫ",
      title: "Комплексная экосистема для трейдера",
      subtitle:
        "Два ключевых направления: фундаментальное обучение пониманию рынка и ежедневная практическая работа по сигналам.",
      education: {
        tag: "АКАДЕМИЯ ТРЕЙДИНГА",
        title: "Обучение системному трейдингу",
        description:
          "Структурированная программа подготовки для тех, кто хочет самостоятельно читать график, понимать логику крупного игрока и торговать с математическим перевесом.",
        programTitle: "Структурированная программа обучения:",
        modules: [
          "Анализ рыночной структуры и определение истинного тренда",
          "Уровни ликвидности, опционные зоны и баланс спроса/предложения",
          "Специфика работы с золотом (XAU/USD), мажорами Forex и нефтью WTI",
          "Криптовалютный рынок (BTC, ETH, альткоины): спот и фьючерсы",
          "Профессиональный риск-менеджмент и психология дисциплины",
        ],
        formatTitle: "Формат подготовки и практики:",
        formats: [
          "Пошаговые видеоуроки без воды",
          "Проверка и разбор домашних заданий на реальных графиках",
          "Живые сессии вопросов-ответов и разбор ошибок",
        ],
        ctaLabel: "Узнать об обучении в Telegram",
      },
      signals: {
        tag: "TELEGRAM СООБЩЕСТВО",
        title: "Telegram-канал с прогнозами и сигналами",
        description:
          "Ежедневная аналитика, готовые торговые сценарии и четкие точки входа с полным сопровождением позиции от открытия до фиксации прибыли.",
        features: [
          "Публикация торговых идей до начала импульса с графической разметкой",
          "Точные координаты сделки: уровень входа (Entry), Stop-Loss и каскад Take-Profit",
          "Оперативное сопровождение: перевод в безубыток и частичная фиксация",
          "Утренние видео-апдейты по золоту XAU/USD и основным валютным парам",
        ],
        ctaLabel: "Перейти в Telegram @InfoForexTrainingLife",
        sample: {
          channelName: "ForexTraining Life | Сигналы & Аналитика",
          time: "Сегодня, 10:15 МСК",
          comment:
            "Захват ликвидности под зоной опционного баланса D1 + реакция на блок заказов H1. При достижении TP1 фиксируем 50% объема и переводим сделку в БУ.",
          status: "TP1 ДОСТИГНУТ (+145 пунктов) • Сделка в безубытке",
        },
      },
    },
    reviews: {
      badge: "YOUTUBE ВИДЕО-ХАБ • АВТООБНОВЛЕНИЕ",
      title: "Обзор рынка и аналитика на YouTube",
      subtitle:
        "Свежие видеоролики подтягиваются автоматически с официального канала @forextraininglife. Нажмите на любой выпуск, чтобы открыть разбор на YouTube.",
      newBadge: "НОВЫЙ ВЫПУСК",
      defaultBadge: "ОБЗОР РЫНКА",
      viewsSuffix: "просм.",
      watchOnYoutube: "YouTube",
    },
    reviewsSection: {
      badge: "ОТЗЫВЫ УЧАСТНИКОВ",
      title: "Отзывы трейдеров и учеников",
      subtitle:
        "Раздел подготовлен для реальных историй, скриншотов сделок и отзывов участников сообщества ForexTraining Life — мы добавим первые проверенные кейсы совсем скоро.",
      comingSoonTag: "СКОРО ПОЯВЯТСЯ",
      cards: [
        {
          tag: "ОБУЧЕНИЕ • XAU/USD",
          title: "Реальные кейсы выпускников академии",
          desc: "Здесь будут опубликованы разборы прогресса учеников, освоение опционных уровней и отчёты по риск-менеджменту.",
          meta: "Обновляется модератором",
        },
        {
          tag: "VIP СИГНАЛЫ • FOREX",
          title: "Результаты участников Telegram-клуба",
          desc: "Отзывы подписчиков о точности ежедневных сценариев, сопровождении сделок и работе по золоту XAU/USD.",
          meta: "Проверенные отклики",
        },
        {
          tag: "КРИПТО • НАСТАВНИЧЕСТВО",
          title: "Видео-отзывы и мнения трейдеров",
          desc: "Живая обратная связь от трейдеров с разным опытом — от первых шагов на рынке до системной торговли.",
          meta: "Скоро в разделе",
        },
      ],
      ctaTitle: "Уже торгуете или учитесь с ForexTraining Life?",
      ctaSubtitle: "Поделитесь результатом в нашем Telegram-сообществе или посмотрите свежие разборы.",
      ctaBtn: "Перейти в Telegram-чат",
    },
    footer: {
      desc: "Присоединяйтесь к нашему сообществу трейдеров в Telegram, смотрите свежие обзоры рынка на YouTube и установите PWA-приложение на свой смартфон.",
      telegramTitle: "Telegram-канал",
      youtubeTitle: "YouTube-канал",
      instagramTitle: "Instagram",
      pwaTitle: "Мобильное PWA-приложение ForexTraining Life",
      pwaDesc: "Установите на главный экран iOS (Safari «На экран Домой») или Android в один клик",
      installBtn: "Установить приложение",
      guideBtn: "Инструкция для iOS / Android",
      riskDisclaimer:
        "Предупреждение о рисках: Торговля на финансовых рынках (Forex, контракты на разницу цен CFD, металлы XAU/USD и криптовалюты) сопряжена с высоким уровнем риска и может подходить не всем инвесторам. Высокое кредитное плечо может работать как в вашу пользу, так и против вас. Все материалы, видеообзоры, прогнозы и сигналы, представленные на сайте ForexTraining Life, в Telegram-канале @InfoForexTrainingLife и на YouTube-канале @forextraininglife, носят исключительно информационный, аналитический и образовательный характер и не являются индивидуальной инвестиционной рекомендацией.",
      copyright: `© ${currentYear} ForexTraining Life. Все права защищены.`,
    },
    pwaModal: {
      badge: "PWA ПРИЛОЖЕНИЕ",
      title: "Установить ForexTraining Life",
      subtitle: "Быстрый доступ к обзорам рынка и сигналам с главного экрана",
      alreadyInstalled: "Приложение ForexTraining Life уже установлено на вашем устройстве!",
      iosTitle: "Инструкция для iPhone / iPad (Safari):",
      iosStep1Title: "1. Нажмите «Поделиться»",
      iosStep1Desc: "Иконка квадрата со стрелкой вверх в нижней панели браузера Safari.",
      iosStep2Title: "2. Выберите «На экран «Домой»»",
      iosStep2Desc: "Прокрутите меню вниз и нажмите «На экран «Домой»» (Add to Home Screen), затем «Добавить».",
      otherTitle: "Установка на Android / ПК (Chrome, Edge):",
      otherStep1Title: "1. Откройте меню браузера (⋮)",
      otherStep1Desc: "Нажмите на три точки в правом верхнем углу браузера или значок установки в адресной строке.",
      otherStep2Title: "2. Выберите «Установить приложение»",
      otherStep2Desc: "Или «Добавить на главный экран» — иконка FTL Trading появится среди ваших приложений.",
      closeBtn: "Понятно",
    },
  },

  en: {
    intro: {
      brandName: "ForexTraining Life",
      slogan: "Trade and earn together with us",
      skip: "Skip",
      enterSite: "Enter Website",
    },
    nav: {
      subtitle: "Forex & Crypto Academy",
      about: "About",
      education: "Education",
      signals: "Signals & Forecasts",
      marketReview: "Market Review",
      reviews: "Reviews",
      contacts: "Contacts",
      installApp: "Install PWA",
      pwaActive: "PWA Active",
      installMobile: "Install App on Smartphone",
      lightTheme: "Light Theme",
      darkTheme: "Dark Theme",
      languageLabel: "Language",
    },
    hero: {
      badge: "FOREX & CRYPTO TRADING ACADEMY • 17+ YEARS EXPERIENCE",
      welcomeLine: "Welcome to our website",
      animatedTitle: "ForexTraining Life",
      slogan: "Trade and earn together with us",
      subtitle:
        "Professional trading on Forex and Cryptocurrency markets. A systematic approach to market structure, options levels, and liquidity zones. Conscious trading education without illusions plus daily forecasts and trading signals.",
      primaryCta: "Get Signals in Telegram",
      secondaryCta: "Watch Market Review",
      highlights: [
        { label: "Market Focus", value: "XAU/USD • Forex • Crypto" },
        { label: "Methodology", value: "Options + Technical Structure" },
        { label: "Analytics", value: "Weekly & Daily Breakdowns" },
      ],
      quotesPanel: {
        title: "Market Quotes",
        subtitle: "5 Major Forex Pairs + 5 Top Cryptos",
        liveBadge: "TRADINGVIEW",
        tabAll: "All (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        viewChart: "View Chart",
        footerNote: "Click «View Chart» to open the live interactive chart on TradingView",
      },
    },
    about: {
      badge: "EXPERTISE & PROJECT STORY",
      title: "17 Years in the Markets: Systematic Trading Without Illusions",
      subtitle:
        "From early currency trades to building a proprietary methodology combining liquidity zones, options balances, and strict risk management.",
      methodTag: "PROPRIETARY METHODOLOGY",
      authorName: "Founder of ForexTraining Life",
      authorRole: "Practicing Trader • Forex & Crypto Analyst",
      pillars: [
        {
          title: "Options Analysis + Technical Structure",
          desc: "Identifying liquidity sweeps and institutional bias on Gold XAU/USD, major currencies, and cryptocurrencies.",
        },
        {
          title: "Strict Mathematical Risk Management",
          desc: "Capital preservation, tight stop-losses, and staged take-profit targets with breakeven protection.",
        },
        {
          title: "Transparent Public Analytics",
          desc: "Regular weekly market reviews on YouTube and daily trade scenario updates in Telegram.",
        },
      ],
      storyParagraphs: [
        "Practicing trader with 17+ years of real trading experience across global financial markets (Forex, Gold XAU/USD, WTI Oil, and Cryptocurrencies).",
        "Over the years, evolved from classic technical analysis into a complete proprietary trading system uniting market structure, liquidity pools, options data, and disciplined risk control.",
        "Today, ForexTraining Life is a dedicated YouTube channel with weekly and daily market reviews alongside a Telegram community offering trade ideas, signals, and practical mentorship.",
      ],
      counters: [
        { value: "17+", label: "Years of Live Trading", accent: "gold" },
        { value: "Forex & Crypto", label: "Core Markets & XAU/USD", accent: "green" },
        { value: "Weekly & Daily", label: "YouTube Market Reviews", accent: "green" },
        { value: "24/7", label: "Telegram Community Support", accent: "gold" },
      ],
    },
    services: {
      badge: "CORE DIRECTIONS",
      title: "Complete Ecosystem for Traders",
      subtitle:
        "Two flagship pillars: structured trading education and daily practical guidance through market signals.",
      education: {
        tag: "TRADING ACADEMY",
        title: "Systematic Trading Education",
        description:
          "A structured curriculum designed for traders who want to read charts independently, understand smart money flow, and trade with statistical edge.",
        programTitle: "Structured Curriculum:",
        modules: [
          "Market structure analysis and true trend identification",
          "Liquidity pools, options balance zones, and supply/demand",
          "Trading Gold (XAU/USD), Forex majors, and WTI crude oil",
          "Cryptocurrency markets (BTC, ETH, altcoins): spot & futures",
          "Professional risk management and trading psychology",
        ],
        formatTitle: "Training & Practice Format:",
        formats: [
          "Step-by-step video lessons without fluff",
          "Homework reviews on real live market charts",
          "Live Q&A sessions and trade breakdown clinics",
        ],
        ctaLabel: "Ask About Training in Telegram",
      },
      signals: {
        tag: "TELEGRAM COMMUNITY",
        title: "Telegram Channel with Forecasts & Signals",
        description:
          "Daily market analytics, clear trade setups, and exact entry levels with full position management from entry to take-profit.",
        features: [
          "Trade scenarios published ahead of market impulse with chart markups",
          "Clear order parameters: Entry zone, Stop-Loss, and Take-Profit targets",
          "Active trade management: breakeven shifts and partial profit taking",
          "Morning video updates on Gold XAU/USD and major currency pairs",
        ],
        ctaLabel: "Join Telegram @InfoForexTrainingLife",
        sample: {
          channelName: "ForexTraining Life | Signals & Analytics",
          time: "Today, 10:15 UTC+3",
          comment:
            "Liquidity sweep below D1 options balance zone + reaction from H1 order block. Taking 50% profit at TP1 and moving Stop-Loss to breakeven.",
          status: "TP1 HIT (+145 pips) • Position at Breakeven",
        },
      },
    },
    reviews: {
      badge: "YOUTUBE VIDEO HUB • AUTO-SYNC",
      title: "Market Reviews & Analytics on YouTube",
      subtitle:
        "Fresh videos are automatically synced from the official @forextraininglife channel. Click any card to watch directly on YouTube.",
      newBadge: "NEW RELEASE",
      defaultBadge: "MARKET REVIEW",
      viewsSuffix: "views",
      watchOnYoutube: "YouTube",
    },
    reviewsSection: {
      badge: "COMMUNITY FEEDBACK",
      title: "Trader & Student Reviews",
      subtitle:
        "This section is dedicated to verified student results, trade breakdowns, and feedback from our ForexTraining Life community — real testimonials will be published here soon.",
      comingSoonTag: "COMING SOON",
      cards: [
        {
          tag: "ACADEMY • XAU/USD",
          title: "Verified Student Progress Cases",
          desc: "Real learning milestones, mastery of options levels, and disciplined risk-management reports from our students.",
          meta: "Curated & verified",
        },
        {
          tag: "VIP SIGNALS • FOREX",
          title: "Telegram Club Member Results",
          desc: "Member impressions on the precision of daily trade setups, active trade management, and Gold XAU/USD scenarios.",
          meta: "Community feedback",
        },
        {
          tag: "CRYPTO • MENTORSHIP",
          title: "Video Testimonials & Stories",
          desc: "Authentic feedback from traders of all levels — from building first foundations to consistent systematic trading.",
          meta: "Publishing soon",
        },
      ],
      ctaTitle: "Already trading or studying with ForexTraining Life?",
      ctaSubtitle: "Share your experience in our Telegram community or check our latest market breakdowns.",
      ctaBtn: "Open Telegram Community",
    },
    footer: {
      desc: "Join our trading community on Telegram, watch fresh weekly market reviews on YouTube, and install the ForexTraining Life PWA app on your phone.",
      telegramTitle: "Telegram Channel",
      youtubeTitle: "YouTube Channel",
      instagramTitle: "Instagram",
      pwaTitle: "ForexTraining Life Mobile PWA App",
      pwaDesc: "Install on your iOS (Safari «Add to Home Screen») or Android home screen in one tap",
      installBtn: "Install App",
      guideBtn: "iOS / Android Guide",
      riskDisclaimer:
        "Risk Warning: Trading financial markets (Forex, CFDs, Gold XAU/USD, and cryptocurrencies) carries a high level of risk and may not be suitable for all investors. High leverage can work both for and against you. All materials, video reviews, forecasts, and signals provided on ForexTraining Life, Telegram @InfoForexTrainingLife, and YouTube @forextraininglife are strictly for educational and analytical purposes and do not constitute financial advice.",
      copyright: `© ${currentYear} ForexTraining Life. All rights reserved.`,
    },
    pwaModal: {
      badge: "PWA APPLICATION",
      title: "Install ForexTraining Life",
      subtitle: "Instant access to market reviews and signals from your home screen",
      alreadyInstalled: "ForexTraining Life app is already installed on your device!",
      iosTitle: "Guide for iPhone / iPad (Safari):",
      iosStep1Title: "1. Tap the «Share» button",
      iosStep1Desc: "The square icon with an upward arrow at the bottom bar of Safari.",
      iosStep2Title: "2. Select «Add to Home Screen»",
      iosStep2Desc: "Scroll down, tap «Add to Home Screen», and then tap «Add».",
      otherTitle: "Install on Android / Desktop (Chrome, Edge):",
      otherStep1Title: "1. Open the browser menu (⋮)",
      otherStep1Desc: "Tap the three dots in the top-right corner or the install icon in the address bar.",
      otherStep2Title: "2. Select «Install App»",
      otherStep2Desc: "Or «Add to Home Screen» — the FTL Trading icon will appear among your apps.",
      closeBtn: "Got it",
    },
  },

  tr: {
    intro: {
      brandName: "ForexTraining Life",
      slogan: "Bizimle birlikte işlem yapın ve kazanın",
      skip: "Geç",
      enterSite: "Siteye Gir",
    },
    nav: {
      subtitle: "Forex ve Kripto Akademisi",
      about: "Proje Hakkında",
      education: "Eğitim",
      signals: "Sinyaller ve Tahminler",
      marketReview: "Piyasa Analizi",
      reviews: "Yorumlar",
      contacts: "İletişim",
      installApp: "PWA Yükle",
      pwaActive: "PWA Aktif",
      installMobile: "Uygulamayı Telefona Yükle",
      lightTheme: "Açık Tema",
      darkTheme: "Koyu Tema",
      languageLabel: "Dil",
    },
    hero: {
      badge: "FOREX VE KRİPTO TİCARET AKADEMİSİ • 17+ YIL DENEYİM",
      welcomeLine: "Web sitemize hoş geldiniz",
      animatedTitle: "ForexTraining Life",
      slogan: "Bizimle birlikte işlem yapın ve kazanın",
      subtitle:
        "Forex ve Kripto para piyasalarında profesyonel trading. Piyasa yapısı, opsiyon seviyeleri ve likidite bölgelerinin analizine sistematik yaklaşım. Hayallere yer bırakmayan bilinçli ticaret eğitimi ve günlük piyasa tahminleri ile alım-satım sinyallerine erişim.",
      primaryCta: "Telegram'da Sinyalleri Al",
      secondaryCta: "Piyasa Analizini İzle",
      highlights: [
        { label: "Piyasa Odağı", value: "XAU/USD • Forex • Kripto" },
        { label: "Metodoloji", value: "Opsiyonlar + Teknik Yapı" },
        { label: "Analitik", value: "Haftalık ve Günlük İncelemeler" },
      ],
      quotesPanel: {
        title: "Piyasa Kurları",
        subtitle: "5 Ana Forex Paritesi + 5 Kripto Para",
        liveBadge: "TRADINGVIEW",
        tabAll: "Tümü (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Kripto (5)",
        viewChart: "Grafiği Gör",
        footerNote: "Canlı etkileşimli TradingView grafiğini açmak için «Grafiği Gör» düğmesine tıklayın",
      },
    },
    about: {
      badge: "UZMANLIK VE PROJE HİKAYESİ",
      title: "Piyasalarda 17 Yıl: Hayallersiz Sistematik Trading",
      subtitle:
        "Klasik döviz piyasasındaki ilk işlemlerden likidite bölgeleri, opsiyon dengeleri ve sıkı risk yönetimini birleştiren özgün bir metodolojiye.",
      methodTag: "ÖZGÜN METODOLOJİ",
      authorName: "ForexTraining Life Kurucusu",
      authorRole: "Aktif Trader • Forex ve Kripto Analisti",
      pillars: [
        {
          title: "Opsiyon Analizi + Teknik Görünüm",
          desc: "Altın XAU/USD, majör döviz çiftleri ve kripto piyasasında likidite bölgelerinin ve büyük sermaye yönünün tespiti.",
        },
        {
          title: "Sıkı Matematiksel Risk Yönetimi",
          desc: "Sermaye koruma, dar Stop-Loss kullanımı ve başabaş (breakeven) korumasıyla kademeli kâr realizasyonu.",
        },
        {
          title: "Şeffaf ve Açık Analitik",
          desc: "YouTube'da düzenli haftalık piyasa değerlendirmeleri ve Telegram'da günlük işlem senaryoları.",
        },
      ],
      storyParagraphs: [
        "Küresel finans piyasalarında (Forex, Altın XAU/USD, WTI Petrol ve Kripto paralar) 17 yılı aşkın gerçek işlem deneyimine sahip aktif trader.",
        "Yıllar içinde klasik teknik analizden piyasa yapısını, likidite havuzlarını, opsiyon verilerini ve disiplinli risk kontrolünü bir araya getiren eksiksiz bir işlem sistemi geliştirildi.",
        "Bugün ForexTraining Life; düzenli haftalık ve günlük piyasa analizlerinin yayınlandığı bir YouTube kanalı ile işlem fikirleri, sinyaller ve uygulamalı eğitim sunan güçlü bir Telegram topluluğudur.",
      ],
      counters: [
        { value: "17+", label: "Yıllık Canlı Piyasa Deneyimi", accent: "gold" },
        { value: "Forex & Crypto", label: "Temel Piyasalar ve XAU/USD", accent: "green" },
        { value: "Weekly & Daily", label: "Haftalık YouTube Analizleri", accent: "green" },
        { value: "24/7", label: "Telegram Topluluk Desteği", accent: "gold" },
      ],
    },
    services: {
      badge: "ÇALIŞMA ALANLARI",
      title: "Traderlar İçin Kapsamlı Ekosistem",
      subtitle:
        "İki temel sütun: piyasayı anlamaya yönelik yapılandırılmış eğitim ve günlük sinyallerle pratik uygulama.",
      education: {
        tag: "TRADING AKADEMİSİ",
        title: "Sistematik Trading Eğitimi",
        description:
          "Grafikleri bağımsız olarak okumak, büyük oyuncuların mantığını kavramak ve istatistiksel avantajla işlem yapmak isteyenler için yapılandırılmış eğitim programı.",
        programTitle: "Yapılandırılmış Eğitim Programı:",
        modules: [
          "Piyasa yapısı analizi ve gerçek trendin belirlenmesi",
          "Likidite seviyeleri, opsiyon bölgeleri ve arz/talep dengesi",
          "Altın (XAU/USD), Forex majör pariteler ve WTI petrol stratejileri",
          "Kripto para piyasası (BTC, ETH, altcoinler): spot ve vadeli işlemler",
          "Profesyonel risk yönetimi ve işlem psikolojisi disiplini",
        ],
        formatTitle: "Eğitim ve Uygulama Formatı:",
        formats: [
          "Gereksiz detaylardan arındırılmış adım adım video dersler",
          "Gerçek piyasa grafikleri üzerinde ödev kontrolü ve analizi",
          "Canlı soru-cevap oturumları ve hata incelemeleri",
        ],
        ctaLabel: "Telegram'dan Eğitim Hakkında Bilgi Al",
      },
      signals: {
        tag: "TELEGRAM TOPLULUĞU",
        title: "Tahmin ve Sinyal Telegram Kanalı",
        description:
          "Günlük piyasa analizi, hazır işlem senaryoları ve pozisyonun açılışından kâr alımına kadar eksiksiz takip ile net giriş seviyeleri.",
        features: [
          "Fiyat hareketi başlamadan önce grafik çizimleriyle paylaşılan işlem fikirleri",
          "Net işlem parametreleri: Giriş (Entry), Stop-Loss ve kademeli Take-Profit hedefleri",
          "Aktif pozisyon yönetimi: maliyete çekme (BE) ve kısmi kâr realizasyonu",
          "Altın XAU/USD ve ana döviz pariteleri için sabah video güncellemeleri",
        ],
        ctaLabel: "Telegram'a Katıl @InfoForexTrainingLife",
        sample: {
          channelName: "ForexTraining Life | Sinyaller ve Analiz",
          time: "Bugün, 10:15 UTC+3",
          comment:
            "D1 opsiyon denge bölgesi altında likidite alımı + H1 emir bloğundan tepki. TP1 seviyesinde hacmin %50'sini kapatıp Stop-Loss'u giriş noktasına çekiyoruz.",
          status: "TP1 ULAŞILDI (+145 pip) • İşlem Başabaşta (BE)",
        },
      },
    },
    reviews: {
      badge: "YOUTUBE VİDEO MERKEZİ • OTOMATİK GÜNCELLEME",
      title: "YouTube'da Piyasa Analizleri",
      subtitle:
        "En güncel videolar resmi @forextraininglife kanalından otomatik olarak çekilir. Analizi YouTube'da izlemek için herhangi bir karta tıklayın.",
      newBadge: "YENİ BÖLÜM",
      defaultBadge: "PİYASA ANALİZİ",
      viewsSuffix: "izlenme",
      watchOnYoutube: "YouTube",
    },
    reviewsSection: {
      badge: "TOPLULUK GERİ BİLDİRİMLERİ",
      title: "Trader ve Öğrenci Yorumları",
      subtitle:
        "Bu bölüm ForexTraining Life topluluğundaki öğrencilerin gerçek başarı hikayeleri, işlem ekran görüntüleri ve doğrulanmış yorumları için ayrılmıştır — çok yakında eklenecektir.",
      comingSoonTag: "ÇOK YAKINDA",
      cards: [
        {
          tag: "EĞİTİM • XAU/USD",
          title: "Akademi Öğrencilerinin Gerçek Sonuçları",
          desc: "Öğrencilerimizin ilerleme raporları, opsiyon seviyelerini kavrama süreçleri ve disiplinli risk yönetimi örnekleri burada paylaşılacak.",
          meta: "Moderatör onaylı",
        },
        {
          tag: "VIP SİNYALLER • FOREX",
          title: "Telegram Kulübü Üye Deneyimleri",
          desc: "Günlük senaryoların tutarlılığı, pozisyon yönetimi ve Altın XAU/USD analizleri hakkındaki üye değerlendirmeleri.",
          meta: "Doğrulanmış yorumlar",
        },
        {
          tag: "KRİPTO • MENTORLUK",
          title: "Video Yorumlar ve Trader Görüşleri",
          desc: "Piyasadaki ilk adımlardan sistematik ticarete kadar farklı seviyelerdeki yatırımcıların gerçek geri bildirimleri.",
          meta: "Yakında yayında",
        },
      ],
      ctaTitle: "ForexTraining Life ile işlem yapıyor veya eğitim alıyor musunuz?",
      ctaSubtitle: "Deneyiminizi Telegram topluluğumuzda paylaşın veya en son analizlerimizi inceleyin.",
      ctaBtn: "Telegram Sohbetine Katıl",
    },
    footer: {
      desc: "Telegram'daki trader topluluğumuza katılın, YouTube'daki en güncel piyasa analizlerini izleyin ve PWA uygulamasını telefonunuza yükleyin.",
      telegramTitle: "Telegram Kanalı",
      youtubeTitle: "YouTube Kanalı",
      instagramTitle: "Instagram",
      pwaTitle: "ForexTraining Life Mobil PWA Uygulaması",
      pwaDesc: "iOS (Safari «Ana Ekrana Ekle») veya Android ana ekranına tek dokunuşla yükleyin",
      installBtn: "Uygulamayı Yükle",
      guideBtn: "iOS / Android Kurulum Rehberi",
      riskDisclaimer:
        "Risk Uyarısı: Finansal piyasalarda (Forex, CFD sözleşmeleri, Altın XAU/USD ve kripto paralar) işlem yapmak yüksek risk içerir ve tüm yatırımcılar için uygun olmayabilir. Yüksek kaldıraç lehinize olduğu kadar aleyhinize de çalışabilir. ForexTraining Life web sitesinde, @InfoForexTrainingLife Telegram kanalında ve @forextraininglife YouTube kanalında sunulan tüm materyaller, video analizler, tahminler ve sinyaller yalnızca bilgilendirme, analiz ve eğitim amaçlıdır; kişisel yatırım tavsiyesi niteliği taşımaz.",
      copyright: `© ${currentYear} ForexTraining Life. Tüm hakları saklıdır.`,
    },
    pwaModal: {
      badge: "PWA UYGULAMASI",
      title: "ForexTraining Life'ı Yükle",
      subtitle: "Ana ekrandan piyasa analizlerine ve sinyallere anında erişim",
      alreadyInstalled: "ForexTraining Life uygulaması cihazınızda zaten yüklü!",
      iosTitle: "iPhone / iPad (Safari) Kurulum Rehberi:",
      iosStep1Title: "1. «Paylaş» düğmesine dokunun",
      iosStep1Desc: "Safari tarayıcısının alt çubuğundaki yukarı oklu kare simgesi.",
      iosStep2Title: "2. «Ana Ekrana Ekle» seçeneğini seçin",
      iosStep2Desc: "Menüyü aşağı kaydırıp «Ana Ekrana Ekle» (Add to Home Screen) ve ardından «Ekle»ye dokunun.",
      otherTitle: "Android / Masaüstü (Chrome, Edge) Kurulumu:",
      otherStep1Title: "1. Tarayıcı menüsünü açın (⋮)",
      otherStep1Desc: "Sağ üst köşedeki üç noktaya veya adres çubuğundaki yükleme simgesine tıklayın.",
      otherStep2Title: "2. «Uygulamayı yükle»yi seçin",
      otherStep2Desc: "Veya «Ana ekrana ekle» — FTL Trading simgesi uygulamalarınız arasında görünecektir.",
      closeBtn: "Anlaşıldı",
    },
  },

  es: {
    intro: {
      brandName: "ForexTraining Life",
      slogan: "Opera y gana junto con nosotros",
      skip: "Saltar",
      enterSite: "Entrar al sitio",
    },
    nav: {
      subtitle: "Academia de Forex y Cripto",
      about: "Sobre el proyecto",
      education: "Formación",
      signals: "Señales y Pronósticos",
      marketReview: "Análisis de Mercado",
      reviews: "Reseñas",
      contacts: "Contacto",
      installApp: "Instalar PWA",
      pwaActive: "PWA Activa",
      installMobile: "Instalar app en el móvil",
      lightTheme: "Tema Claro",
      darkTheme: "Tema Oscuro",
      languageLabel: "Idioma",
    },
    hero: {
      badge: "ACADEMIA DE TRADING FOREX Y CRIPTO • 17+ AÑOS DE EXPERIENCIA",
      welcomeLine: "Bienvenido a nuestro sitio web",
      animatedTitle: "ForexTraining Life",
      slogan: "Opera y gana junto con nosotros",
      subtitle:
        "Trading profesional en los mercados de Forex y Criptomonedas. Enfoque sistemático para analizar la estructura del mercado, niveles de opciones y zonas de liquidez. Formación consciente sin ilusiones y acceso a pronósticos diarios y señales de trading.",
      primaryCta: "Recibir señales en Telegram",
      secondaryCta: "Ver análisis de mercado",
      highlights: [
        { label: "Enfoque de mercado", value: "XAU/USD • Forex • Cripto" },
        { label: "Metodología", value: "Opciones + Estructura Técnica" },
        { label: "Analítica", value: "Revisiones semanales y diarias" },
      ],
      quotesPanel: {
        title: "Cotizaciones del Mercado",
        subtitle: "5 Pares Forex Principales + 5 Criptomonedas",
        liveBadge: "TRADINGVIEW",
        tabAll: "Todos (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Cripto (5)",
        viewChart: "Ver Gráfico",
        footerNote: "Haz clic en «Ver Gráfico» para abrir el gráfico interactivo en vivo en TradingView",
      },
    },
    about: {
      badge: "EXPERIENCIA E HISTORIA DEL PROYECTO",
      title: "17 años en los mercados: trading sistemático sin ilusiones",
      subtitle:
        "Desde las primeras operaciones en divisas hasta la creación de una metodología propia que combina zonas de liquidez, balances de opciones y gestión estricta del riesgo.",
      methodTag: "METODOLOGÍA PROPIA",
      authorName: "Fundador de ForexTraining Life",
      authorRole: "Trader profesional • Analista de Forex y Cripto",
      pillars: [
        {
          title: "Análisis de Opciones + Estructura Técnica",
          desc: "Detección de zonas de liquidez y sesgo institucional en Oro XAU/USD, divisas principales y criptomonedas.",
        },
        {
          title: "Gestión Matemática del Riesgo",
          desc: "Protección del capital, Stop-Loss ajustado y toma de beneficios escalonada con protección a breakeven.",
        },
        {
          title: "Analítica Pública y Transparente",
          desc: "Revisiones semanales de mercado en YouTube y seguimiento diario de escenarios en Telegram.",
        },
      ],
      storyParagraphs: [
        "Trader en activo con más de 17 años de experiencia real operando en los mercados financieros globales (Forex, Oro XAU/USD, Petróleo WTI y Criptomonedas).",
        "A lo largo de los años, evolucionó desde el análisis técnico clásico hacia un sistema de trading propio que integra estructura de mercado, piscinas de liquidez, datos de opciones y control disciplinado del riesgo.",
        "Hoy, ForexTraining Life es un canal de YouTube referente con análisis semanales y diarios, junto a una comunidad en Telegram con ideas de trading, señales y mentoría práctica.",
      ],
      counters: [
        { value: "17+", label: "Años operando en vivo", accent: "gold" },
        { value: "Forex & Crypto", label: "Mercados clave y XAU/USD", accent: "green" },
        { value: "Weekly & Daily", label: "Análisis en video en YouTube", accent: "green" },
        { value: "24/7", label: "Soporte de la comunidad Telegram", accent: "gold" },
      ],
    },
    services: {
      badge: "ÁREAS DE TRABAJO",
      title: "Ecosistema Integral para el Trader",
      subtitle:
        "Dos pilares fundamentales: formación estructurada para entender el mercado y práctica diaria mediante señales.",
      education: {
        tag: "ACADEMIA DE TRADING",
        title: "Formación en Trading Sistemático",
        description:
          "Programa estructurado diseñado para quienes desean leer los gráficos por sí mismos, comprender la lógica institucional y operar con ventaja estadística.",
        programTitle: "Plan de estudios estructurado:",
        modules: [
          "Análisis de la estructura del mercado e identificación de la tendencia real",
          "Niveles de liquidez, zonas de opciones y equilibrio entre oferta y demanda",
          "Operativa en Oro (XAU/USD), pares mayores de Forex y petróleo WTI",
          "Mercado de criptomonedas (BTC, ETH, altcoins): spot y futuros",
          "Gestión profesional del riesgo y psicología de disciplina",
        ],
        formatTitle: "Formato de formación y práctica:",
        formats: [
          "Videolecciones paso a paso sin relleno",
          "Revisión de tareas sobre gráficos reales en vivo",
          "Sesiones en directo de preguntas y respuestas y corrección de errores",
        ],
        ctaLabel: "Consultar sobre formación en Telegram",
      },
      signals: {
        tag: "COMUNIDAD TELEGRAM",
        title: "Canal de Telegram con Pronósticos y Señales",
        description:
          "Analítica diaria, escenarios claros de trading y puntos exactos de entrada con acompañamiento completo desde la apertura hasta el cierre.",
        features: [
          "Ideas de trading publicadas antes del impulso con marcado gráfico",
          "Parámetros exactos: zona de entrada (Entry), Stop-Loss y objetivos Take-Profit",
          "Gestión activa: paso a breakeven y cierres parciales de beneficios",
          "Actualizaciones matutinas en video sobre Oro XAU/USD y divisas principales",
        ],
        ctaLabel: "Unirse a Telegram @InfoForexTrainingLife",
        sample: {
          channelName: "ForexTraining Life | Señales y Analítica",
          time: "Hoy, 10:15 UTC+3",
          comment:
            "Toma de liquidez bajo la zona de balance de opciones D1 + reacción en bloque de órdenes H1. Cerramos el 50% en TP1 y movemos el Stop-Loss a breakeven.",
          status: "TP1 ALCANZADO (+145 pips) • Posición en Breakeven",
        },
      },
    },
    reviews: {
      badge: "CENTRO DE VIDEOS YOUTUBE • SINCRONIZACIÓN AUTOMÁTICA",
      title: "Análisis de Mercado en YouTube",
      subtitle:
        "Los videos más recientes se sincronizan automáticamente desde el canal oficial @forextraininglife. Haz clic en cualquier tarjeta para verlo en YouTube.",
      newBadge: "NUEVO ESTRENO",
      defaultBadge: "ANÁLISIS DE MERCADO",
      viewsSuffix: "vistas",
      watchOnYoutube: "YouTube",
    },
    reviewsSection: {
      badge: "OPINIONES DE LA COMUNIDAD",
      title: "Reseñas de Traders y Alumnos",
      subtitle:
        "Esta sección está preparada para casos reales, resultados de alumnos y reseñas verificadas de nuestra comunidad ForexTraining Life — muy pronto publicaremos los primeros testimonios.",
      comingSoonTag: "PRÓXIMAMENTE",
      cards: [
        {
          tag: "FORMACIÓN • XAU/USD",
          title: "Casos reales de alumnos de la academia",
          desc: "Aquí compartiremos avances reales, dominio de los niveles de opciones y reportes de gestión del riesgo.",
          meta: "Verificado por moderación",
        },
        {
          tag: "SEÑALES VIP • FOREX",
          title: "Resultados de miembros del club Telegram",
          desc: "Testimonios de suscriptores sobre la precisión de los escenarios diarios, gestión de operaciones y análisis en Oro XAU/USD.",
          meta: "Opiniones verificadas",
        },
        {
          tag: "CRIPTO • MENTORÍA",
          title: "Video-reseñas y experiencias",
          desc: "Comentarios auténticos de traders de distintos niveles: desde sus primeros pasos hasta la operativa sistemática.",
          meta: "Disponible pronto",
        },
      ],
      ctaTitle: "¿Ya operas o te formas con ForexTraining Life?",
      ctaSubtitle: "Comparte tus resultados en nuestra comunidad de Telegram o revisa los últimos análisis.",
      ctaBtn: "Ir al chat de Telegram",
    },
    footer: {
      desc: "Únete a nuestra comunidad de traders en Telegram, mira los análisis semanales en YouTube e instala la aplicación PWA en tu smartphone.",
      telegramTitle: "Canal de Telegram",
      youtubeTitle: "Canal de YouTube",
      instagramTitle: "Instagram",
      pwaTitle: "Aplicación Móvil PWA ForexTraining Life",
      pwaDesc: "Instálala en la pantalla de inicio de iOS (Safari «Añadir a pantalla de inicio») o Android en un toque",
      installBtn: "Instalar Aplicación",
      guideBtn: "Guía iOS / Android",
      riskDisclaimer:
        "Aviso de riesgo: Operar en los mercados financieros (Forex, CFD, Oro XAU/USD y criptomonedas) conlleva un alto nivel de riesgo y puede no ser adecuado para todos los inversores. El alto apalancamiento puede jugar tanto a favor como en contra. Todos los materiales, análisis en video, pronósticos y señales publicados en ForexTraining Life, Telegram @InfoForexTrainingLife y YouTube @forextraininglife tienen fines exclusivamente informativos, analíticos y educativos, y no constituyen asesoramiento financiero personalizado.",
      copyright: `© ${currentYear} ForexTraining Life. Todos los derechos reservados.`,
    },
    pwaModal: {
      badge: "APLICACIÓN PWA",
      title: "Instalar ForexTraining Life",
      subtitle: "Acceso directo a análisis de mercado y señales desde tu pantalla de inicio",
      alreadyInstalled: "¡La aplicación ForexTraining Life ya está instalada en tu dispositivo!",
      iosTitle: "Guía para iPhone / iPad (Safari):",
      iosStep1Title: "1. Pulsa el botón «Compartir»",
      iosStep1Desc: "El icono del cuadrado con una flecha hacia arriba en la barra inferior de Safari.",
      iosStep2Title: "2. Selecciona «Añadir a pantalla de inicio»",
      iosStep2Desc: "Desplázate hacia abajo, pulsa «Añadir a pantalla de inicio» y luego «Añadir».",
      otherTitle: "Instalar en Android / Escritorio (Chrome, Edge):",
      otherStep1Title: "1. Abre el menú del navegador (⋮)",
      otherStep1Desc: "Pulsa los tres puntos en la esquina superior derecha o el icono de instalación en la barra de direcciones.",
      otherStep2Title: "2. Selecciona «Instalar aplicación»",
      otherStep2Desc: "O «Añadir a la pantalla de inicio» — el icono de FTL Trading aparecerá entre tus apps.",
      closeBtn: "Entendido",
    },
  },
};

export function getT(lang: Language): TranslationSchema {
  return translations[lang];
}
