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

// 10 инструментов: 5 Forex/Gold + 5 Crypto со ссылками на TradingView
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
    academyLabel: string;
    slogan: string;
    skip: string;
    enterSite: string;
  };
  nav: {
    subtitle: string;
    about: string;
    education: string;
    signals: string;
    copyTrading: string;
    marketReview: string;
    reviews: string;
    contacts: string;
    installApp: string;
    pwaActive: string;
    installMobile: string;
    lightTheme: string;
    darkTheme: string;
    languageLabel: string;
    menuTitle: string;
    closeMenu: string;
    backToTop: string;
  };
  hero: {
    badge: string;
    academyLabel: string;
    welcomeLine: string;
    animatedTitle: string;
    slogan: string;
    subtitle: string;
    ctaEducation: string;
    ctaSignals: string;
    ctaCopyTrading: string;
    highlights: { label: string; value: string }[];
    quotesPanel: {
      title: string;
      subtitle: string;
      liveBadge: string;
      tabAll: string;
      tabForex: string;
      tabCrypto: string;
      viewChart: string;
      openTradingView: string;
      footerNote: string;
      statusLive: string;
      statusFxRef: string;
      statusDelayed: string;
      statusUnavailable: string;
      loadingLabel: string;
      updatedAtPrefix: string;
      overviewForex: string;
      overviewCrypto: string;
      advancingLabel: string;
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
    schematic: {
      headerTag: string;
      structureTab: string;
      liquidityTab: string;
      optionsTab: string;
      structureDesc: string;
      liquidityDesc: string;
      optionsDesc: string;
    };
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    education: {
      tag: string;
      title: string;
      description: string;
      roadmapTitle: string;
      programTitle: string;
      modules: string[];
      tracksTitle: string;
      beginnerTrackTitle: string;
      beginnerTrackDesc: string;
      experiencedTrackTitle: string;
      experiencedTrackDesc: string;
      practiceBadge: string;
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
      formatPreviewBadge: string;
      buyTab: string;
      sellTab: string;
      trailingStopLabel: string;
      statusLabel: string;
      scenarioLabel: string;
      sample: {
        channelName: string;
        time: string;
        comment: string;
        status: string;
      };
      sellSample: {
        pair: string;
        direction: string;
        entry: string;
        stopLoss: string;
        takeProfit: string;
        trailingStop: string;
        riskReward: string;
        time: string;
        comment: string;
        status: string;
      };
    };
    copyTrading: {
      tag: string;
      title: string;
      subtitle: string;
      points: { title: string; desc: string }[];
      ctaLabel: string;
      disclaimer: string;
    };
  };
  reviews: {
    badge: string;
    title: string;
    subtitle: string;
    latestFeaturedLabel: string;
    moreVideosLabel: string;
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
      kind: "text" | "screenshot" | "video" | "story";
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
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      slogan: "Торгуй и зарабатывай вместе с нами",
      skip: "Пропустить",
      enterSite: "Перейти на сайт",
    },
    nav: {
      subtitle: "Forex & Crypto Academy",
      about: "О проекте",
      education: "Обучение",
      signals: "Сигналы",
      copyTrading: "Копи-трейдинг",
      marketReview: "Обзор рынка",
      reviews: "Отзывы",
      contacts: "Контакты",
      installApp: "PWA",
      pwaActive: "PWA Активно",
      installMobile: "Установить приложение на смартфон",
      lightTheme: "Светлая тема",
      darkTheme: "Тёмная тема",
      languageLabel: "Язык",
      menuTitle: "Навигация",
      closeMenu: "Закрыть меню",
      backToTop: "Наверх",
    },
    hero: {
      badge: "17+ ЛЕТ В РЫНКЕ • XAU/USD • FOREX • CRYPTO",
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      welcomeLine: "Системная аналитика и обучение трейдингу",
      animatedTitle: "ForexTraining Life",
      slogan: "Осознанный трейдинг на рынках Forex и Криптовалют",
      subtitle:
        "Профессиональный анализ рыночной структуры, опционных уровней и зон ликвидности. Пошаговое обучение без иллюзий, ежедневные прогнозы по XAU/USD и валютным парам, а также подключение к копи-трейдингу.",
      ctaEducation: "Обучение",
      ctaSignals: "Торговые сигналы",
      ctaCopyTrading: "Копи-трейдинг",
      highlights: [
        { label: "Фокус рынка", value: "XAU/USD • Forex • Crypto" },
        { label: "Методология", value: "Опционы + Ликвидность" },
        { label: "Аналитика", value: "Еженедельные и дневные разборы" },
      ],
      quotesPanel: {
        title: "Рыночные котировки",
        subtitle: "5 Forex инструментов + 5 Криптовалют • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Все (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        viewChart: "График",
        openTradingView: "Открыть в TradingView",
        footerNote:
          "Данные носят справочный характер. Для точных биржевых котировок откройте график на TradingView.",
        statusLive: "Данные обновлены",
        statusFxRef: "Справочные курсы FX + Crypto",
        statusDelayed: "Данные задерживаются — проверьте TradingView",
        statusUnavailable: "Источник временно недоступен — откройте TradingView",
        loadingLabel: "Загрузка котировок...",
        updatedAtPrefix: "Обновлено:",
        overviewForex: "Forex + Золото",
        overviewCrypto: "Crypto рынок",
        advancingLabel: "в росте",
      },
    },
    about: {
      badge: "ЭКСПЕРТИЗА И МЕТОДОЛОГИЯ",
      title: "17+ лет практического опыта на финансовых рынках",
      subtitle:
        "От первых сделок на классическом валютном рынке до собственной торговой системы, объединяющей рыночную структуру, ликвидность, опционный анализ и строгий риск-менеджмент.",
      methodTag: "ТОРГОВАЯ МЕТОДОЛОГИЯ",
      authorName: "Основатель ForexTraining Life",
      authorRole: "Трейдер-практик • Аналитик Forex & Crypto",
      pillars: [
        {
          title: "Опционный анализ + Рыночная структура",
          desc: "Определение зон баланса крупного капитала и истинного направления тренда по XAU/USD, Forex и Crypto.",
        },
        {
          title: "Ликвидность и точки входа",
          desc: "Работа от снятия ликвидности (BSL/SSL) и реакции на ключевые ценовые зоны с коротким Stop-Loss.",
        },
        {
          title: "Математический риск-менеджмент",
          desc: "Защита депозита, фиксация прибыли по целям и дисциплинированный перевод позиции в безубыток.",
        },
      ],
      storyParagraphs: [
        "Трейдер-практик с 17+ годами реальной торговли на финансовых рынках: Forex, золото XAU/USD, нефть WTI и Криптовалюты.",
        "За годы работы сформирована целостная система, в которой сочетаются рыночная структура, анализ зон ликвидности, опционные уровни и математический контроль рисков.",
        "Сегодня ForexTraining Life — это авторский YouTube-канал с регулярными обзорами рынка, обучение трейдингу и открытое Telegram-сообщество с торговыми сценариями.",
      ],
      counters: [
        { value: "17+", label: "Лет практического опыта", accent: "gold" },
        { value: "Forex & Crypto", label: "Золото XAU/USD и валюты", accent: "green" },
        { value: "Weekly & Daily", label: "Обзоры рынка на YouTube", accent: "green" },
        { value: "24/7", label: "Сообщество в Telegram", accent: "gold" },
      ],
      schematic: {
        headerTag: "ВИЗУАЛЬНАЯ МОДЕЛЬ АНАЛИЗА",
        structureTab: "Рыночная структура",
        liquidityTab: "Ликвидность",
        optionsTab: "Опционы и Риск",
        structureDesc:
          "Идентификация импульсных сдвигов (BOS / CHoCH) и ключевых максимумов/минимумов перед поиском точки входа.",
        liquidityDesc:
          "Поиск скопления стоп-ордеров (BSL / SSL) и подтверждённой реакции от зоны интереса крупного игрока.",
        optionsDesc:
          "Сопоставление опционных уровней баланса с соотношением риск/прибыль от 1:3 и защитой позиции в безубыток.",
      },
    },
    services: {
      badge: "ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА И ТЕРМИНАЛ",
      title: "Экосистема обучения и торговых решений",
      subtitle:
        "Системная программа подготовки трейдеров, ежедневные торговые сценарии в Telegram и сопровождение по копи-трейдингу.",
      education: {
        tag: "АКАДЕМИЯ ТРЕЙДИНГА",
        title: "Обучение системному трейдингу",
        description:
          "Последовательный маршрут обучения: от понимания механики рынка и ликвидности до самостоятельного анализа графиков и управления рисками.",
        roadmapTitle: "Маршрут программы обучения",
        programTitle: "Модули программы:",
        modules: [
          "Анализ рыночной структуры и определение истинного тренда",
          "Уровни ликвидности, опционные зоны и баланс спроса/предложения",
          "Специфика работы с золотом (XAU/USD), мажорами Forex и нефтью WTI",
          "Криптовалютный рынок (BTC, ETH, альткоины): спот и фьючерсы",
          "Профессиональный риск-менеджмент и психология дисциплины",
        ],
        tracksTitle: "Кому подходит программа",
        beginnerTrackTitle: "Для начинающих трейдеров",
        beginnerTrackDesc:
          "Последовательная база без лишнего шума: структура рынка, логика движения цены, постановка стоп-ордеров и базовый контроль риска.",
        experiencedTrackTitle: "Для опытных трейдеров",
        experiencedTrackDesc:
          "Углубление в опционный анализ, карты ликвидности, тонкости работы с XAU/USD и систематизацию собственной статистики сделок.",
        practiceBadge: "ПРАКТИКА И РАЗБОР",
        formatTitle: "Формат практических занятий:",
        formats: [
          "Пошаговые видеоуроки без воды",
          "Проверка и разбор домашних заданий на реальных графиках",
          "Живые сессии вопросов-ответов и разбор ошибок",
        ],
        ctaLabel: "Узнать об обучении в Telegram",
      },
      signals: {
        tag: "TELEGRAM СООБЩЕСТВО",
        title: "Торговые сигналы и прогнозы",
        description:
          "Ежедневная аналитика, готовые торговые сценарии и чёткие параметры сделки с полным сопровождением до фиксации результата.",
        features: [
          "Публикация торговых идей до начала импульса с графической разметкой",
          "Точные координаты сделки: Entry, Stop-Loss, Take-Profit и Trailing Stop",
          "Оперативное сопровождение: перевод в безубыток и частичная фиксация",
          "Утренние видео-апдейты по золоту XAU/USD и основным валютным парам",
        ],
        ctaLabel: "Перейти в Telegram @InfoForexTrainingLife",
        formatPreviewBadge: "ПРИМЕР ФОРМАТА СИГНАЛА",
        buyTab: "BUY • XAU/USD",
        sellTab: "SELL • EUR/USD",
        trailingStopLabel: "TP 2 / TRAILING",
        statusLabel: "Статус сценария",
        scenarioLabel: "Торговый сценарий",
        sample: {
          channelName: "ForexTraining Life | Сигналы & Аналитика",
          time: "Формат публикации • 10:15 МСК",
          comment:
            "Захват ликвидности под зоной опционного баланса D1 + реакция на блок заказов H1. При достижении TP1 фиксируем 50% объёма и переводим сделку в безубыток.",
          status: "Пример структуры сопровождения: TP1 → перевод в БУ / Trailing Stop",
        },
        sellSample: {
          pair: "EUR/USD",
          direction: "SELL LIMIT / SHORT",
          entry: "1.0585 – 1.0595",
          stopLoss: "1.0620",
          takeProfit: "1.0510",
          trailingStop: "Trailing после +35 п.",
          riskReward: "1 : 2.8",
          time: "Формат публикации • 14:30 МСК",
          comment:
            "Снятие верхней ликвидности сессии над локальным максимумом H1 и тест зоны предложения. Сопровождение позиции по структуре.",
          status: "Пример структуры сценария: активное сопровождение по целям",
        },
      },
      copyTrading: {
        tag: "КОПИ-ТРЕЙДИНГ",
        title: "Копи-трейдинг с контролем рисков",
        subtitle:
          "Возможность повторять системные торговые сделки по ключевым инструментам (Forex, XAU/USD) с прозрачной логикой управления объёмом и ограничениями просадки.",
        points: [
          {
            title: "Автоматическое повторение",
            desc: "Синхронизация сделок напрямую на вашем счёте без необходимости круглосуточно следить за терминалом.",
          },
          {
            title: "Прозрачные лимиты риска",
            desc: "Фиксированный риск на позицию, обязательный Stop-Loss и единые правила риск-менеджмента.",
          },
          {
            title: "Индивидуальный онбординг",
            desc: "Условия подключения, минимальные требования и ответы на вопросы предоставляются лично через Telegram.",
          },
        ],
        ctaLabel: "Уточнить условия копи-трейдинга",
        disclaimer:
          "Прошлые результаты не гарантируют будущую доходность. Все детали подключения уточняйте в официальном Telegram-канале.",
      },
    },
    reviews: {
      badge: "YOUTUBE ВИДЕО-ХАБ • АВТООБНОВЛЕНИЕ",
      title: "Обзор рынка и аналитика на YouTube",
      subtitle:
        "Свежие видеоролики автоматически подтягиваются с официального канала @forextraininglife. Нажмите на любой выпуск, чтобы открыть разбор на YouTube.",
      latestFeaturedLabel: "ПОСЛЕДНИЙ ВЫПУСК",
      moreVideosLabel: "Другие свежие обзоры",
      newBadge: "НОВЫЙ ВЫПУСК",
      defaultBadge: "ОБЗОР РЫНКА",
      viewsSuffix: "просм.",
      watchOnYoutube: "Смотреть на YouTube",
    },
    reviewsSection: {
      badge: "ОТЗЫВЫ И КЕЙСЫ СООБЩЕСТВА",
      title: "Отзывы трейдеров и учеников",
      subtitle:
        "Раздел спроектирован под четыре формата реальной обратной связи. Мы принципиально не публикуем выдуманные отзывы — первые проверенные материалы появятся здесь по мере поступления.",
      comingSoonTag: "СЛОТ ГОТОВ • СКОРО",
      cards: [
        {
          kind: "text",
          tag: "ТЕКСТОВЫЕ ОТЗЫВЫ",
          title: "Текстовые отклики участников",
          desc: "Подробные письменные отзывы выпускников программы обучения и подписчиков аналитического канала.",
          meta: "Формат: текст + профиль",
        },
        {
          kind: "screenshot",
          tag: "СКРИНШОТЫ",
          title: "Скриншоты разборов и переписок",
          desc: "Оригинальные скриншоты отзывов из Telegram-сообщества и графических разборов домашних заданий.",
          meta: "Формат: медиа-превью",
        },
        {
          kind: "video",
          tag: "ВИДЕООТЗЫВЫ",
          title: "Видеоотзывы трейдеров",
          desc: "Живые видеокомментарии участников о процессе обучения, дисциплине и применении методологии на практике.",
          meta: "Формат: видео-карточка",
        },
        {
          kind: "story",
          tag: "ИСТОРИИ УЧЕНИКОВ",
          title: "Истории пути в трейдинге",
          desc: "Развёрнутые истории развития учеников: от устранения хаотичных входов до системного риск-менеджмента.",
          meta: "Формат: кейс ученика",
        },
      ],
      ctaTitle: "Уже учитесь или торгуете с ForexTraining Life?",
      ctaSubtitle: "Поделитесь обратной связью в нашем официальном Telegram-канале — ваш отзыв попадёт в этот раздел.",
      ctaBtn: "Написать в Telegram",
    },
    footer: {
      desc: "Присоединяйтесь к сообществу трейдеров в Telegram, смотрите свежие обзоры рынка на YouTube и установите мобильное PWA-приложение.",
      telegramTitle: "Telegram-канал",
      youtubeTitle: "YouTube-канал",
      instagramTitle: "Instagram",
      pwaTitle: "Мобильное PWA-приложение",
      pwaDesc: "Быстрый запуск с главного экрана iOS («На экран Домой») и Android",
      installBtn: "Установить PWA",
      guideBtn: "Инструкция",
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
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      slogan: "Trade and earn together with us",
      skip: "Skip",
      enterSite: "Enter Website",
    },
    nav: {
      subtitle: "Forex & Crypto Academy",
      about: "About",
      education: "Education",
      signals: "Signals",
      copyTrading: "Copy Trading",
      marketReview: "Market Review",
      reviews: "Reviews",
      contacts: "Contacts",
      installApp: "PWA",
      pwaActive: "PWA Active",
      installMobile: "Install App on Smartphone",
      lightTheme: "Light Theme",
      darkTheme: "Dark Theme",
      languageLabel: "Language",
      menuTitle: "Navigation",
      closeMenu: "Close menu",
      backToTop: "Top",
    },
    hero: {
      badge: "17+ YEARS IN MARKETS • XAU/USD • FOREX • CRYPTO",
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      welcomeLine: "Systematic market analytics & trader education",
      animatedTitle: "ForexTraining Life",
      slogan: "Conscious trading across Forex & Cryptocurrency markets",
      subtitle:
        "Professional analysis of market structure, options balance levels, and liquidity pools. Structured education without illusions, daily XAU/USD and FX scenarios, plus disciplined copy trading.",
      ctaEducation: "Education",
      ctaSignals: "Trading Signals",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Market Focus", value: "XAU/USD • Forex • Crypto" },
        { label: "Methodology", value: "Options + Liquidity" },
        { label: "Analytics", value: "Weekly & Daily Breakdowns" },
      ],
      quotesPanel: {
        title: "Market Quotes",
        subtitle: "5 Major Forex Pairs + 5 Cryptocurrencies • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "All (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        viewChart: "Chart",
        openTradingView: "Open in TradingView",
        footerNote:
          "Prices are for reference. Open any instrument on TradingView for full institutional charting.",
        statusLive: "Feed updated",
        statusFxRef: "FX reference + Live Crypto",
        statusDelayed: "Data delayed — check TradingView",
        statusUnavailable: "Feed unavailable — open TradingView",
        loadingLabel: "Loading quotes...",
        updatedAtPrefix: "Updated:",
        overviewForex: "Forex + Gold",
        overviewCrypto: "Crypto Market",
        advancingLabel: "advancing",
      },
    },
    about: {
      badge: "EXPERTISE & METHODOLOGY",
      title: "17+ Years of Practical Market Experience",
      subtitle:
        "From early currency trades to a complete proprietary system combining market structure, liquidity pools, options analysis, and strict risk management.",
      methodTag: "TRADING METHODOLOGY",
      authorName: "Founder of ForexTraining Life",
      authorRole: "Practicing Trader • Forex & Crypto Analyst",
      pillars: [
        {
          title: "Options Analysis + Market Structure",
          desc: "Identifying institutional balance zones and true trend direction across XAU/USD, Forex, and Crypto.",
        },
        {
          title: "Liquidity & Execution Precision",
          desc: "Working from liquidity sweeps (BSL/SSL) and reactions at key price zones with tight Stop-Loss placement.",
        },
        {
          title: "Mathematical Risk Management",
          desc: "Capital preservation, staged target execution, and disciplined breakeven protection.",
        },
      ],
      storyParagraphs: [
        "Practicing trader with 17+ years of real trading experience across global financial markets: Forex, Gold XAU/USD, WTI Oil, and Cryptocurrencies.",
        "Over the years, built a cohesive trading framework uniting market structure, liquidity zones, options levels, and mathematical risk control.",
        "Today, ForexTraining Life brings together a YouTube channel with regular market reviews, structured trading education, and a Telegram community.",
      ],
      counters: [
        { value: "17+", label: "Years of Practical Experience", accent: "gold" },
        { value: "Forex & Crypto", label: "Gold XAU/USD & Majors", accent: "green" },
        { value: "Weekly & Daily", label: "YouTube Market Reviews", accent: "green" },
        { value: "24/7", label: "Telegram Community", accent: "gold" },
      ],
      schematic: {
        headerTag: "ANALYTICAL FRAMEWORK MODEL",
        structureTab: "Market Structure",
        liquidityTab: "Liquidity",
        optionsTab: "Options & Risk",
        structureDesc:
          "Mapping structural shifts (BOS / CHoCH) and key swing highs/lows before defining trade bias.",
        liquidityDesc:
          "Locating resting stop pools (BSL / SSL) and waiting for confirmed reaction from key zones.",
        optionsDesc:
          "Aligning options balance zones with 1:3+ Risk/Reward parameters and breakeven protection.",
      },
    },
    services: {
      badge: "EDUCATION PLATFORM & TERMINAL",
      title: "Ecosystem for Education & Trading Execution",
      subtitle:
        "A structured learning curriculum, daily trading scenarios in Telegram, and risk-controlled copy trading.",
      education: {
        tag: "TRADING ACADEMY",
        title: "Systematic Trading Education",
        description:
          "A clear learning path from foundational market mechanics and liquidity to independent chart analysis and risk management.",
        roadmapTitle: "Learning Curriculum Roadmap",
        programTitle: "Program Modules:",
        modules: [
          "Market structure analysis and true trend identification",
          "Liquidity pools, options balance zones, and supply/demand",
          "Trading Gold (XAU/USD), Forex majors, and WTI crude oil",
          "Cryptocurrency markets (BTC, ETH, altcoins): spot & futures",
          "Professional risk management and trading psychology",
        ],
        tracksTitle: "Who This Program Serves",
        beginnerTrackTitle: "For Beginners",
        beginnerTrackDesc:
          "A clean foundation without noise: market structure, price delivery logic, stop placement, and core risk control.",
        experiencedTrackTitle: "For Experienced Traders",
        experiencedTrackDesc:
          "Deeper focus on options levels, liquidity mapping, XAU/USD execution nuances, and systematic journaling.",
        practiceBadge: "PRACTICE & CLINICS",
        formatTitle: "Practical Learning Format:",
        formats: [
          "Step-by-step video lessons without fluff",
          "Homework reviews on real live market charts",
          "Live Q&A sessions and trade breakdown clinics",
        ],
        ctaLabel: "Ask About Training in Telegram",
      },
      signals: {
        tag: "TELEGRAM COMMUNITY",
        title: "Trading Signals & Forecasts",
        description:
          "Daily market analytics, clear trade scenarios, and structured order levels with active management through targets.",
        features: [
          "Trade scenarios shared ahead of market impulse with chart markups",
          "Clear parameters: Entry, Stop-Loss, Take-Profit, and Trailing Stop",
          "Active position management: breakeven shifts and partial profit taking",
          "Morning video updates on Gold XAU/USD and major currency pairs",
        ],
        ctaLabel: "Join Telegram @InfoForexTrainingLife",
        formatPreviewBadge: "SIGNAL FORMAT PREVIEW",
        buyTab: "BUY • XAU/USD",
        sellTab: "SELL • EUR/USD",
        trailingStopLabel: "TP 2 / TRAILING",
        statusLabel: "Scenario Status",
        scenarioLabel: "Trade Scenario",
        sample: {
          channelName: "ForexTraining Life | Signals & Analytics",
          time: "Format Preview • 10:15 UTC+3",
          comment:
            "Liquidity sweep below D1 options balance zone + reaction from H1 order block. Taking 50% at TP1 and moving Stop-Loss to breakeven.",
          status: "Management Example: TP1 reached → Breakeven / Trailing Stop",
        },
        sellSample: {
          pair: "EUR/USD",
          direction: "SELL LIMIT / SHORT",
          entry: "1.0585 – 1.0595",
          stopLoss: "1.0620",
          takeProfit: "1.0510",
          trailingStop: "Trailing after +35 pips",
          riskReward: "1 : 2.8",
          time: "Format Preview • 14:30 UTC+3",
          comment:
            "Session liquidity sweep above H1 local high followed by supply zone test. Managed strictly by market structure.",
          status: "Scenario Example: Active management toward targets",
        },
      },
      copyTrading: {
        tag: "COPY TRADING",
        title: "Risk-Controlled Copy Trading",
        subtitle:
          "Follow systematic trades across core instruments (Forex, XAU/USD) with transparent position sizing and strict drawdown rules.",
        points: [
          {
            title: "Automated Replication",
            desc: "Trades synchronize directly to your account without needing to monitor charts all day.",
          },
          {
            title: "Transparent Risk Limits",
            desc: "Fixed risk per setup, mandatory Stop-Loss protection, and consistent risk management.",
          },
          {
            title: "Personal Onboarding",
            desc: "Connection terms, account requirements, and guidance are provided directly via Telegram.",
          },
        ],
        ctaLabel: "Request Copy Trading Details",
        disclaimer:
          "Past performance does not guarantee future results. Reach out via our official Telegram channel for details.",
      },
    },
    reviews: {
      badge: "YOUTUBE VIDEO HUB • AUTO-SYNC",
      title: "Market Reviews & Analytics on YouTube",
      subtitle:
        "Fresh videos are automatically synced from the official @forextraininglife channel. Click any release to watch on YouTube.",
      latestFeaturedLabel: "LATEST RELEASE",
      moreVideosLabel: "More Recent Breakdowns",
      newBadge: "NEW RELEASE",
      defaultBadge: "MARKET REVIEW",
      viewsSuffix: "views",
      watchOnYoutube: "Watch on YouTube",
    },
    reviewsSection: {
      badge: "COMMUNITY FEEDBACK",
      title: "Trader & Student Reviews",
      subtitle:
        "Designed for four authentic feedback formats. We never publish fabricated testimonials — verified entries will appear here as they arrive.",
      comingSoonTag: "SLOT READY • SOON",
      cards: [
        {
          kind: "text",
          tag: "TEXT REVIEWS",
          title: "Written Trader Feedback",
          desc: "Detailed written impressions from Academy students and subscribers of the analytics channel.",
          meta: "Format: text + profile",
        },
        {
          kind: "screenshot",
          tag: "SCREENSHOTS",
          title: "Chart & Chat Screenshots",
          desc: "Original screenshots of Telegram community feedback and homework chart reviews.",
          meta: "Format: media preview",
        },
        {
          kind: "video",
          tag: "VIDEO REVIEWS",
          title: "Video Testimonials",
          desc: "Authentic video feedback from traders sharing their learning experience and risk discipline.",
          meta: "Format: video card",
        },
        {
          kind: "story",
          tag: "STUDENT STORIES",
          title: "Student Progress Stories",
          desc: "In-depth journeys from eliminating chaotic entries to building a systematic trading process.",
          meta: "Format: student case",
        },
      ],
      ctaTitle: "Already studying or trading with ForexTraining Life?",
      ctaSubtitle: "Share your experience in our official Telegram channel to be featured here.",
      ctaBtn: "Message on Telegram",
    },
    footer: {
      desc: "Join our trading community on Telegram, watch fresh weekly market reviews on YouTube, and install the mobile PWA app.",
      telegramTitle: "Telegram Channel",
      youtubeTitle: "YouTube Channel",
      instagramTitle: "Instagram",
      pwaTitle: "Mobile PWA Application",
      pwaDesc: "Launch directly from your iOS («Add to Home Screen») or Android home screen",
      installBtn: "Install PWA",
      guideBtn: "Guide",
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
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      slogan: "Bizimle birlikte işlem yapın ve kazanın",
      skip: "Geç",
      enterSite: "Siteye Gir",
    },
    nav: {
      subtitle: "Forex ve Kripto Akademisi",
      about: "Proje",
      education: "Eğitim",
      signals: "Sinyaller",
      copyTrading: "Kopya İşlem",
      marketReview: "Analizler",
      reviews: "Yorumlar",
      contacts: "İletişim",
      installApp: "PWA",
      pwaActive: "PWA Aktif",
      installMobile: "Uygulamayı Telefona Yükle",
      lightTheme: "Açık Tema",
      darkTheme: "Koyu Tema",
      languageLabel: "Dil",
      menuTitle: "Menü",
      closeMenu: "Menüyü kapat",
      backToTop: "Yukarı",
    },
    hero: {
      badge: "17+ YIL DENEYİM • XAU/USD • FOREX • KRİPTO",
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      welcomeLine: "Sistematik piyasa analitiği ve trader eğitimi",
      animatedTitle: "ForexTraining Life",
      slogan: "Forex ve Kripto piyasalarında bilinçli ve disiplinli trading",
      subtitle:
        "Piyasa yapısı, opsiyon seviyeleri ve likidite bölgelerinin profesyonel analizi. Hayalsiz eğitim, günlük XAU/USD ve Forex senaryoları ile kontrollü kopya işlem çözümleri.",
      ctaEducation: "Eğitim",
      ctaSignals: "İşlem Sinyalleri",
      ctaCopyTrading: "Kopya İşlem",
      highlights: [
        { label: "Piyasa Odağı", value: "XAU/USD • Forex • Kripto" },
        { label: "Metodoloji", value: "Opsiyonlar + Likidite" },
        { label: "Analitik", value: "Haftalık ve Günlük İncelemeler" },
      ],
      quotesPanel: {
        title: "Piyasa Kurları",
        subtitle: "5 Ana Forex Paritesi + 5 Kripto Para • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Tümü (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Kripto (5)",
        viewChart: "Grafik",
        openTradingView: "TradingView'da Aç",
        footerNote:
          "Veriler bilgi amaçlıdır. Canlı kurumsal grafikler için TradingView üzerinden inceleyin.",
        statusLive: "Veriler güncellendi",
        statusFxRef: "FX referans + Canlı Kripto",
        statusDelayed: "Veriler gecikmeli — TradingView'ı kontrol edin",
        statusUnavailable: "Kaynak geçici olarak kapalı — TradingView'ı açın",
        loadingLabel: "Kurlar yükleniyor...",
        updatedAtPrefix: "Güncelleme:",
        overviewForex: "Forex + Altın",
        overviewCrypto: "Kripto Piyasası",
        advancingLabel: "yükselişte",
      },
    },
    about: {
      badge: "UZMANLIK VE METODOLOJİ",
      title: "Finans Piyasalarında 17+ Yıllık Pratik Deneyim",
      subtitle:
        "İlk döviz işlemlerinden piyasa yapısı, likidite havuzları, opsiyon analizi ve sıkı risk yönetimini birleştiren özgün sisteme.",
      methodTag: "İŞLEM METODOLOJİSİ",
      authorName: "ForexTraining Life Kurucusu",
      authorRole: "Aktif Trader • Forex ve Kripto Analisti",
      pillars: [
        {
          title: "Opsiyon Analizi + Piyasa Yapısı",
          desc: "XAU/USD, Forex ve Kripto piyasalarında büyük sermaye denge bölgelerinin ve gerçek trendin tespiti.",
        },
        {
          title: "Likidite ve Giriş Hassasiyeti",
          desc: "Likidite alımları (BSL/SSL) ve kilit fiyat bölgelerinden dar Stop-Loss ile işlem kurgusu.",
        },
        {
          title: "Matematiksel Risk Yönetimi",
          desc: "Sermaye koruması, kademeli kâr realizasyonu ve pozisyonun başabaş (breakeven) noktasına çekilmesi.",
        },
      ],
      storyParagraphs: [
        "Küresel finans piyasalarında (Forex, Altın XAU/USD, WTI Petrol ve Kripto paralar) 17+ yıllık gerçek işlem tecrübesine sahip aktif trader.",
        "Yıllar içinde piyasa yapısı, likidite bölgeleri, opsiyon seviyeleri ve matematiksel risk kontrolünü birleştiren bütünleşik bir sistem oluşturuldu.",
        "Bugün ForexTraining Life; YouTube'da düzenli piyasa analizleri, yapılandırılmış eğitim ve Telegram topluluğu ile hizmet vermektedir.",
      ],
      counters: [
        { value: "17+", label: "Yıllık Pratik Deneyim", accent: "gold" },
        { value: "Forex & Crypto", label: "Altın XAU/USD ve Pariteler", accent: "green" },
        { value: "Weekly & Daily", label: "YouTube Piyasa Analizleri", accent: "green" },
        { value: "24/7", label: "Telegram Topluluğu", accent: "gold" },
      ],
      schematic: {
        headerTag: "ANALİTİK YAPI MODELİ",
        structureTab: "Piyasa Yapısı",
        liquidityTab: "Likidite",
        optionsTab: "Opsiyon ve Risk",
        structureDesc:
          "İşlem yönünü belirlemeden önce yapısal kırılımların (BOS / CHoCH) ve kilit tepe/diplerin haritalanması.",
        liquidityDesc:
          "Stop emir havuzlarının (BSL / SSL) belirlenmesi ve kurumsal ilgi bölgesinden teyitli tepki beklenilmesi.",
        optionsDesc:
          "Opsiyon denge seviyelerinin en az 1:3 Risk/Ödül oranı ve başabaş korumasıyla eşleştirilmesi.",
      },
    },
    services: {
      badge: "EĞİTİM PLATFORMU VE TERMİNAL",
      title: "Eğitim ve İşlem Kararları Ekosistemi",
      subtitle:
        "Yapılandırılmış trader eğitimi, Telegram'da günlük işlem senaryoları ve risk kontrollü kopya işlem altyapısı.",
      education: {
        tag: "TRADING AKADEMİSİ",
        title: "Sistematik Trading Eğitimi",
        description:
          "Piyasa mekaniğini ve likiditeyi anlamaktan bağımsız grafik analizine ve risk yönetimine uzanan net eğitim rotası.",
        roadmapTitle: "Eğitim Yol Haritası",
        programTitle: "Program Modülleri:",
        modules: [
          "Piyasa yapısı analizi ve gerçek trendin belirlenmesi",
          "Likidite seviyeleri, opsiyon bölgeleri ve arz/talep dengesi",
          "Altın (XAU/USD), Forex majör pariteler ve WTI petrol stratejileri",
          "Kripto para piyasası (BTC, ETH, altcoinler): spot ve vadeli işlemler",
          "Profesyonel risk yönetimi ve işlem psikolojisi disiplini",
        ],
        tracksTitle: "Program Kimler İçin Uygun",
        beginnerTrackTitle: "Yeni Başlayanlar İçin",
        beginnerTrackDesc:
          "Karmaşadan uzak temel yapı: piyasa yapısı, fiyat hareket mantığı, stop emri yerleşimi ve temel risk kontrolü.",
        experiencedTrackTitle: "Deneyimli Traderlar İçin",
        experiencedTrackDesc:
          "Opsiyon seviyeleri, likidite haritalama, XAU/USD uygulama incelikleri ve işlem istatistiklerinin sistematikleştirilmesi.",
        practiceBadge: "UYGULAMA VE ANALİZ",
        formatTitle: "Uygulamalı Eğitim Formatı:",
        formats: [
          "Gereksiz detaylardan arındırılmış adım adım video dersler",
          "Gerçek piyasa grafikleri üzerinde ödev kontrolü ve analizi",
          "Canlı soru-cevap oturumları ve hata incelemeleri",
        ],
        ctaLabel: "Telegram'dan Eğitim Hakkında Bilgi Al",
      },
      signals: {
        tag: "TELEGRAM TOPLULUĞU",
        title: "İşlem Sinyalleri ve Tahminler",
        description:
          "Günlük piyasa analizi, net işlem senaryoları ve hedeflere ulaşana kadar tam pozisyon takibi.",
        features: [
          "Fiyat hareketi başlamadan önce grafik çizimleriyle paylaşılan işlem fikirleri",
          "Net parametreler: Entry, Stop-Loss, Take-Profit ve Trailing Stop",
          "Aktif pozisyon yönetimi: başabaş (BE) ve kısmi kâr realizasyonu",
          "Altın XAU/USD ve ana döviz pariteleri için sabah video güncellemeleri",
        ],
        ctaLabel: "Telegram'a Katıl @InfoForexTrainingLife",
        formatPreviewBadge: "SİNYAL FORMAT ÖNİZLEMESİ",
        buyTab: "BUY • XAU/USD",
        sellTab: "SELL • EUR/USD",
        trailingStopLabel: "TP 2 / TRAILING",
        statusLabel: "Senaryo Durumu",
        scenarioLabel: "İşlem Senaryosu",
        sample: {
          channelName: "ForexTraining Life | Sinyaller ve Analiz",
          time: "Format Önizlemesi • 10:15 UTC+3",
          comment:
            "D1 opsiyon denge bölgesi altında likidite alımı + H1 emir bloğundan tepki. TP1'de %50 kapatılıp Stop-Loss girişe çekilir.",
          status: "Yönetim Örneği: TP1 ulaşıldı → Başabaş / Trailing Stop",
        },
        sellSample: {
          pair: "EUR/USD",
          direction: "SELL LIMIT / SHORT",
          entry: "1.0585 – 1.0595",
          stopLoss: "1.0620",
          takeProfit: "1.0510",
          trailingStop: "+35 pip sonrası Trailing",
          riskReward: "1 : 2.8",
          time: "Format Önizlemesi • 14:30 UTC+3",
          comment:
            "H1 yerel zirve üzerinde seans likiditesi alımı ve arz bölgesi testi. Piyasa yapısına göre takip edilir.",
          status: "Senaryo Örneği: Hedeflere doğru aktif pozisyon yönetimi",
        },
      },
      copyTrading: {
        tag: "KOPYA İŞLEM",
        title: "Risk Kontrollü Kopya İşlem",
        subtitle:
          "Temel enstrümanlarda (Forex, XAU/USD) şeffaf pozisyon boyutlandırma ve sıkı düşüş (drawdown) limitleriyle sistematik işlemleri takip etme imkânı.",
        points: [
          {
            title: "Otomatik Eşleştirme",
            desc: "Gün boyu ekran başında kalmadan işlemler doğrudan hesabınızda senkronize edilir.",
          },
          {
            title: "Şeffaf Risk Limitleri",
            desc: "İşlem başına sabit risk, zorunlu Stop-Loss koruması ve tutarlı risk yönetimi.",
          },
          {
            title: "Bireysel Kurulum Desteği",
            desc: "Bağlantı koşulları ve hesap gereksinimleri doğrudan Telegram üzerinden paylaşılır.",
          },
        ],
        ctaLabel: "Kopya İşlem Koşullarını Sor",
        disclaimer:
          "Geçmiş performans gelecekteki sonuçları garanti etmez. Detaylar için resmi Telegram kanalımızdan ulaşabilirsiniz.",
      },
    },
    reviews: {
      badge: "YOUTUBE VİDEO MERKEZİ • OTOMATİK GÜNCELLEME",
      title: "YouTube'da Piyasa Analizleri",
      subtitle:
        "En güncel videolar resmi @forextraininglife kanalından otomatik çekilir. İzlemek için herhangi bir videoya tıklayın.",
      latestFeaturedLabel: "SON BÖLÜM",
      moreVideosLabel: "Diğer Güncel Analizler",
      newBadge: "YENİ BÖLÜM",
      defaultBadge: "PİYASA ANALİZİ",
      viewsSuffix: "izlenme",
      watchOnYoutube: "YouTube'da İzle",
    },
    reviewsSection: {
      badge: "TOPLULUK GERİ BİLDİRİMLERİ",
      title: "Trader ve Öğrenci Yorumları",
      subtitle:
        "Dört gerçek geri bildirim formatı için tasarlandı. Kesinlikle sahte yorum yayınlamıyoruz — doğrulanan içerikler geldikçe burada yer alacaktır.",
      comingSoonTag: "ALAN HAZIR • YAKINDA",
      cards: [
        {
          kind: "text",
          tag: "YAZILI YORUMLAR",
          title: "Yazılı Üye Değerlendirmeleri",
          desc: "Akademi öğrencilerinin ve analiz kanalı takipçilerinin detaylı yazılı geri bildirimleri.",
          meta: "Format: metin + profil",
        },
        {
          kind: "screenshot",
          tag: "EKRAN GÖRÜNTÜLERİ",
          title: "Grafik ve Sohbet Görüntüleri",
          desc: "Telegram topluluğundan orijinal mesaj ekran görüntüleri ve ödev grafik incelemeleri.",
          meta: "Format: medya önizleme",
        },
        {
          kind: "video",
          tag: "VİDEO YORUMLAR",
          title: "Video Geri Bildirimler",
          desc: "Eğitim sürecini ve risk disiplinini paylaşan traderların gerçek video yorumları.",
          meta: "Format: video kartı",
        },
        {
          kind: "story",
          tag: "ÖĞRENCİ HİKAYELERİ",
          title: "Öğrenci Gelişim Hikayeleri",
          desc: "Rastgele işlemlerden sistematik risk yönetimine uzanan öğrenci deneyim hikayeleri.",
          meta: "Format: öğrenci vakası",
        },
      ],
      ctaTitle: "ForexTraining Life ile eğitim alıyor veya işlem yapıyor musunuz?",
      ctaSubtitle: "Deneyiminizi resmi Telegram kanalımızda paylaşın — yorumunuz bu bölümde yayınlansın.",
      ctaBtn: "Telegram'dan Yazın",
    },
    footer: {
      desc: "Telegram'daki trader topluluğumuza katılın, YouTube'daki güncel analizleri izleyin ve mobil PWA uygulamasını yükleyin.",
      telegramTitle: "Telegram Kanalı",
      youtubeTitle: "YouTube Kanalı",
      instagramTitle: "Instagram",
      pwaTitle: "Mobil PWA Uygulaması",
      pwaDesc: "iOS («Ana Ekrana Ekle») ve Android ana ekranından tek dokunuşla açın",
      installBtn: "PWA Yükle",
      guideBtn: "Rehber",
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
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      slogan: "Opera y gana junto con nosotros",
      skip: "Saltar",
      enterSite: "Entrar al sitio",
    },
    nav: {
      subtitle: "Academia de Forex y Cripto",
      about: "Proyecto",
      education: "Formación",
      signals: "Señales",
      copyTrading: "Copy Trading",
      marketReview: "Análisis",
      reviews: "Reseñas",
      contacts: "Contacto",
      installApp: "PWA",
      pwaActive: "PWA Activa",
      installMobile: "Instalar app en el móvil",
      lightTheme: "Tema Claro",
      darkTheme: "Tema Oscuro",
      languageLabel: "Idioma",
      menuTitle: "Navegación",
      closeMenu: "Cerrar menú",
      backToTop: "Arriba",
    },
    hero: {
      badge: "17+ AÑOS EN MERCADOS • XAU/USD • FOREX • CRIPTO",
      academyLabel: "FOREX & CRYPTO TRADING ACADEMY",
      welcomeLine: "Analítica sistemática y formación en trading",
      animatedTitle: "ForexTraining Life",
      slogan: "Trading consciente en los mercados de Forex y Criptomonedas",
      subtitle:
        "Análisis profesional de estructura de mercado, niveles de opciones y zonas de liquidez. Formación paso a paso sin ilusiones, escenarios diarios en XAU/USD y divisas, y copy trading controlado.",
      ctaEducation: "Formación",
      ctaSignals: "Señales de Trading",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Enfoque de mercado", value: "XAU/USD • Forex • Cripto" },
        { label: "Metodología", value: "Opciones + Liquidez" },
        { label: "Analítica", value: "Revisiones semanales y diarias" },
      ],
      quotesPanel: {
        title: "Cotizaciones del Mercado",
        subtitle: "5 Pares Forex + 5 Criptomonedas • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Todos (10)",
        tabForex: "Forex (5)",
        tabCrypto: "Cripto (5)",
        viewChart: "Gráfico",
        openTradingView: "Abrir en TradingView",
        footerNote:
          "Precios orientativos. Abre cualquier instrumento en TradingView para ver el gráfico completo.",
        statusLive: "Datos actualizados",
        statusFxRef: "Referencia FX + Cripto en vivo",
        statusDelayed: "Datos con retraso — verifica TradingView",
        statusUnavailable: "Fuente no disponible — abre TradingView",
        loadingLabel: "Cargando cotizaciones...",
        updatedAtPrefix: "Actualizado:",
        overviewForex: "Forex + Oro",
        overviewCrypto: "Mercado Cripto",
        advancingLabel: "al alza",
      },
    },
    about: {
      badge: "EXPERIENCIA Y METODOLOGÍA",
      title: "17+ años de experiencia práctica en los mercados",
      subtitle:
        "Desde las primeras operaciones en divisas hasta un sistema propio que integra estructura de mercado, liquidez, análisis de opciones y gestión estricta del riesgo.",
      methodTag: "METODOLOGÍA DE TRADING",
      authorName: "Fundador de ForexTraining Life",
      authorRole: "Trader profesional • Analista de Forex y Cripto",
      pillars: [
        {
          title: "Análisis de Opciones + Estructura",
          desc: "Detección de zonas de balance institucional y dirección real de la tendencia en XAU/USD, Forex y Cripto.",
        },
        {
          title: "Liquidez y Precisión de Entrada",
          desc: "Operativa tras tomas de liquidez (BSL/SSL) y reacción en zonas clave con Stop-Loss ajustado.",
        },
        {
          title: "Gestión Matemática del Riesgo",
          desc: "Protección del capital, cierres parciales por objetivos y paso disciplinado a breakeven.",
        },
      ],
      storyParagraphs: [
        "Trader en activo con más de 17 años de experiencia real operando en mercados financieros: Forex, Oro XAU/USD, Petróleo WTI y Criptomonedas.",
        "A lo largo de los años desarrolló un marco integral que une estructura de mercado, zonas de liquidez, niveles de opciones y control matemático del riesgo.",
        "Hoy ForexTraining Life reúne un canal de YouTube con revisiones periódicas, formación estructurada y una comunidad de trading en Telegram.",
      ],
      counters: [
        { value: "17+", label: "Años de experiencia práctica", accent: "gold" },
        { value: "Forex & Crypto", label: "Oro XAU/USD y divisas", accent: "green" },
        { value: "Weekly & Daily", label: "Análisis en YouTube", accent: "green" },
        { value: "24/7", label: "Comunidad en Telegram", accent: "gold" },
      ],
      schematic: {
        headerTag: "MODELO VISUAL DE ANÁLISIS",
        structureTab: "Estructura",
        liquidityTab: "Liquidez",
        optionsTab: "Opciones y Riesgo",
        structureDesc:
          "Identificación de quiebres estructurales (BOS / CHoCH) y máximos/mínimos clave antes de buscar entrada.",
        liquidityDesc:
          "Localización de piscinas de stops (BSL / SSL) y confirmación de reacción en zonas de interés.",
        optionsDesc:
          "Alineación de niveles de balance de opciones con ratios Riesgo/Beneficio desde 1:3 y protección a breakeven.",
      },
    },
    services: {
      badge: "PLATAFORMA EDUCATIVA Y TERMINAL",
      title: "Ecosistema de Formación y Ejecución",
      subtitle:
        "Ruta formativa estructurada, escenarios diarios en Telegram y copy trading con control de riesgo.",
      education: {
        tag: "ACADEMIA DE TRADING",
        title: "Formación en Trading Sistemático",
        description:
          "Recorrido ordenado desde la mecánica del mercado y la liquidez hasta el análisis independiente y la gestión del riesgo.",
        roadmapTitle: "Ruta del programa de formación",
        programTitle: "Módulos del programa:",
        modules: [
          "Análisis de la estructura del mercado e identificación de la tendencia real",
          "Niveles de liquidez, zonas de opciones y equilibrio entre oferta y demanda",
          "Operativa en Oro (XAU/USD), pares mayores de Forex y petróleo WTI",
          "Mercado de criptomonedas (BTC, ETH, altcoins): spot y futuros",
          "Gestión profesional del riesgo y psicología de disciplina",
        ],
        tracksTitle: "A quién va dirigido",
        beginnerTrackTitle: "Para principiantes",
        beginnerTrackDesc:
          "Base clara sin ruido: estructura del mercado, lógica del movimiento del precio, colocación de stops y control básico del riesgo.",
        experiencedTrackTitle: "Para traders con experiencia",
        experiencedTrackDesc:
          "Profundización en niveles de opciones, mapas de liquidez, operativa en XAU/USD y sistematización estadística.",
        practiceBadge: "PRÁCTICA Y REVISIÓN",
        formatTitle: "Formato de sesiones prácticas:",
        formats: [
          "Videolecciones paso a paso sin relleno",
          "Revisión de tareas sobre gráficos reales en vivo",
          "Sesiones en directo de preguntas y respuestas y corrección de errores",
        ],
        ctaLabel: "Consultar sobre formación en Telegram",
      },
      signals: {
        tag: "COMUNIDAD TELEGRAM",
        title: "Señales de Trading y Pronósticos",
        description:
          "Analítica diaria, escenarios claros de trading y parámetros precisos con seguimiento completo hasta objetivos.",
        features: [
          "Ideas de trading publicadas antes del impulso con marcado gráfico",
          "Parámetros claros: Entry, Stop-Loss, Take-Profit y Trailing Stop",
          "Gestión activa: paso a breakeven y cierres parciales de beneficios",
          "Actualizaciones matutinas en video sobre Oro XAU/USD y divisas principales",
        ],
        ctaLabel: "Unirse a Telegram @InfoForexTrainingLife",
        formatPreviewBadge: "VISTA PREVIA DE FORMATO",
        buyTab: "BUY • XAU/USD",
        sellTab: "SELL • EUR/USD",
        trailingStopLabel: "TP 2 / TRAILING",
        statusLabel: "Estado del escenario",
        scenarioLabel: "Escenario de trading",
        sample: {
          channelName: "ForexTraining Life | Señales y Analítica",
          time: "Vista previa • 10:15 UTC+3",
          comment:
            "Toma de liquidez bajo la zona de balance de opciones D1 + reacción en bloque de órdenes H1. Tomamos 50% en TP1 y movemos SL a breakeven.",
          status: "Ejemplo de gestión: TP1 alcanzado → Breakeven / Trailing Stop",
        },
        sellSample: {
          pair: "EUR/USD",
          direction: "SELL LIMIT / SHORT",
          entry: "1.0585 – 1.0595",
          stopLoss: "1.0620",
          takeProfit: "1.0510",
          trailingStop: "Trailing tras +35 pips",
          riskReward: "1 : 2.8",
          time: "Vista previa • 14:30 UTC+3",
          comment:
            "Barrido de liquidez de sesión sobre el máximo local H1 y testeo de zona de oferta. Seguimiento estricto por estructura.",
          status: "Ejemplo de escenario: gestión activa hacia objetivos",
        },
      },
      copyTrading: {
        tag: "COPY TRADING",
        title: "Copy Trading con Control de Riesgo",
        subtitle:
          "Replica operaciones sistemáticas en instrumentos clave (Forex, XAU/USD) con tamaño de posición transparente y límites de drawdown.",
        points: [
          {
            title: "Replicación Automática",
            desc: "Las operaciones se sincronizan en tu cuenta sin necesidad de vigilar gráficos todo el día.",
          },
          {
            title: "Límites Claros de Riesgo",
            desc: "Riesgo fijo por operación, protección obligatoria con Stop-Loss y reglas consistentes.",
          },
          {
            title: "Acompañamiento Inicial",
            desc: "Condiciones de conexión y requisitos de cuenta se entregan directamente por Telegram.",
          },
        ],
        ctaLabel: "Consultar condiciones de Copy Trading",
        disclaimer:
          "Resultados pasados no garantizan rendimientos futuros. Consulta detalles en nuestro canal oficial de Telegram.",
      },
    },
    reviews: {
      badge: "CENTRO DE VIDEOS YOUTUBE • SINCRONIZACIÓN AUTOMÁTICA",
      title: "Análisis de Mercado en YouTube",
      subtitle:
        "Los videos más recientes se sincronizan automáticamente desde @forextraininglife. Haz clic en cualquier entrega para abrirla en YouTube.",
      latestFeaturedLabel: "ÚLTIMO ESTRENO",
      moreVideosLabel: "Otros análisis recientes",
      newBadge: "NUEVO ESTRENO",
      defaultBadge: "ANÁLISIS DE MERCADO",
      viewsSuffix: "vistas",
      watchOnYoutube: "Ver en YouTube",
    },
    reviewsSection: {
      badge: "OPINIONES DE LA COMUNIDAD",
      title: "Reseñas de Traders y Alumnos",
      subtitle:
        "Diseñado para cuatro formatos reales de feedback. Nunca publicamos reseñas inventadas — aquí aparecerán solo testimonios verificados.",
      comingSoonTag: "ESPACIO LISTO • PRONTO",
      cards: [
        {
          kind: "text",
          tag: "RESEÑAS DE TEXTO",
          title: "Opiniones escritas de alumnos",
          desc: "Testimonios detallados de participantes de la academia y suscriptores del canal.",
          meta: "Formato: texto + perfil",
        },
        {
          kind: "screenshot",
          tag: "CAPTURAS",
          title: "Capturas de gráficos y chat",
          desc: "Capturas reales de comentarios en Telegram y revisiones de tareas sobre gráficos.",
          meta: "Formato: vista previa",
        },
        {
          kind: "video",
          tag: "VIDEO-RESEÑAS",
          title: "Testimonios en video",
          desc: "Comentarios reales en video sobre el aprendizaje, disciplina y práctica.",
          meta: "Formato: tarjeta de video",
        },
        {
          kind: "story",
          tag: "HISTORIAS DE ALUMNOS",
          title: "Historias de evolución",
          desc: "Recorridos reales de alumnos: desde evitar entradas impulsivas hasta operar con gestión de riesgo.",
          meta: "Formato: caso de alumno",
        },
      ],
      ctaTitle: "¿Ya operas o te formas con ForexTraining Life?",
      ctaSubtitle: "Comparte tu opinión en nuestro Telegram oficial para publicarla en esta sección.",
      ctaBtn: "Escribir en Telegram",
    },
    footer: {
      desc: "Únete a nuestra comunidad en Telegram, mira los análisis en YouTube e instala la aplicación móvil PWA.",
      telegramTitle: "Canal de Telegram",
      youtubeTitle: "Canal de YouTube",
      instagramTitle: "Instagram",
      pwaTitle: "Aplicación Móvil PWA",
      pwaDesc: "Acceso rápido desde la pantalla de inicio en iOS y Android",
      installBtn: "Instalar PWA",
      guideBtn: "Guía",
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
