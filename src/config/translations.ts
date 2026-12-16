import type { Language } from "@/context/AppSettingsContext";

export interface MarketQuote {
  symbol: string;
  tvSymbol: string;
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
    tvSymbol: "OANDA:XAUUSD",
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
    tvSymbol: "FX:EURUSD",
    label: "Euro / US Dollar",
    category: "forex",
    price: "1.0548",
    change: "+0.28%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:EURUSD",
  },
  {
    symbol: "GBP/USD",
    tvSymbol: "FX:GBPUSD",
    label: "British Pound / USD",
    category: "forex",
    price: "1.2694",
    change: "-0.19%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:GBPUSD",
  },
  {
    symbol: "USD/JPY",
    tvSymbol: "FX:USDJPY",
    label: "US Dollar / Yen",
    category: "forex",
    price: "153.82",
    change: "+0.54%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:USDJPY",
  },
  {
    symbol: "USD/CHF",
    tvSymbol: "FX:USDCHF",
    label: "US Dollar / Franc",
    category: "forex",
    price: "0.8842",
    change: "-0.14%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=FX:USDCHF",
  },
  {
    symbol: "BTC/USDT",
    tvSymbol: "BINANCE:BTCUSDT",
    label: "Bitcoin",
    category: "crypto",
    price: "96,420.00",
    change: "+3.85%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:BTCUSDT",
  },
  {
    symbol: "ETH/USDT",
    tvSymbol: "BINANCE:ETHUSDT",
    label: "Ethereum",
    category: "crypto",
    price: "3,485.60",
    change: "+2.14%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:ETHUSDT",
  },
  {
    symbol: "SOL/USDT",
    tvSymbol: "BINANCE:SOLUSDT",
    label: "Solana",
    category: "crypto",
    price: "242.15",
    change: "+4.62%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:SOLUSDT",
  },
  {
    symbol: "XRP/USDT",
    tvSymbol: "BINANCE:XRPUSDT",
    label: "Ripple",
    category: "crypto",
    price: "1.4820",
    change: "+6.18%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=BINANCE:XRPUSDT",
  },
  {
    symbol: "BNB/USDT",
    tvSymbol: "BINANCE:BNBUSDT",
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
  liveCharts: {
    badge: string;
    title: string;
    subtitle: string;
    openFullChart: string;
    liveStatus: string;
    selectPairLabel: string;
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
      story: string;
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
    publishedTag: string;
    clickToZoom: string;
    closePreview: string;
    videoSoonNote: string;
    storySoonNote: string;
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
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      slogan: "Торгуй и зарабатывай вместе с нами",
      skip: "Пропустить",
      enterSite: "Перейти на сайт",
    },
    nav: {
      subtitle: "Forex & Crypto Channel",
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
      badge: "Forex & Crypto Channel • Trading Community & Signals",
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      welcomeLine: "Forex & Crypto Channel • Сообщество трейдеров • 17+ лет опыта",
      animatedTitle: "ForexTraining Life",
      slogan: "Сообщество людей, неравнодушных к трейдингу",
      subtitle:
        "Канал и живое сообщество людей, которые сами торгуют, занимаются обучением, делятся аналитикой рыночной структуры и опционов, дают торговые сигналы и развивают копи-трейдинг с нашим индикатором (6+ лет).",
      ctaEducation: "Обучение",
      ctaSignals: "Торговые сигналы",
      ctaCopyTrading: "Копи-трейдинг",
      highlights: [
        { label: "Фокус рынка", value: "XAU/USD • Forex • Crypto" },
        { label: "Опыт команды", value: "17+ лет • Индикатор 6+ лет" },
        { label: "Сообщество", value: "Обучение • Сигналы • Копи-трейдинг" },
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
    liveCharts: {
      badge: "TRADINGVIEW • РЕАЛЬНОЕ ВРЕМЯ",
      title: "Живые графики и котировки TradingView",
      subtitle:
        "Переключайтесь между ключевыми парами Forex, золотом XAU/USD и криптовалютами — интерактивный график и лента котировок обновляются в реальном времени.",
      openFullChart: "Открыть на TradingView",
      liveStatus: "Поток TradingView онлайн",
      selectPairLabel: "Выберите инструмент:",
    },
    about: {
      badge: "О СООБЩЕСТВЕ • ИСТОРИЯ И МЕТОДОЛОГИЯ",
      title: "История нашего сообщества: от тернистого пути к системному трейдингу",
      subtitle:
        "Объединение практикующих трейдеров, которые прошли через все испытания рынка, собрали воедино знания и опыт для обучения комьюнити и создали собственный индикатор для копи-трейдинга.",
      methodTag: "КОЛЛЕКТИВНЫЙ ОПЫТ",
      authorName: "Сообщество ForexTraining Life",
      authorRole: "Объединение трейдеров-практиков • Обучение • Копи-трейдинг",
      pillars: [
        {
          title: "Обучение комьюнити от практиков",
          desc: "Пошаговая программа по трейдингу с нуля: от психологии, структуры рынка и риск-менеджмента до стабильного заработка на Форекс и Криптовалютах.",
        },
        {
          title: "Индикатор учителя и учеников (6+ лет в рынке)",
          desc: "Благодаря нашему учителю и ученикам, которые достигли высот в трейдинге и продолжили работать вместе, этот индикатор торгует более 6 лет с положительной статистикой.",
        },
        {
          title: "Автоматический алгоритм и Копи-трейдинг",
          desc: "На базе нашего индикатора (H4 / H1): открывает интрадей и среднесрочные сделки, тралит стоп-лосс, ставит в безубыток и работает под любой депозит 24/7.",
        },
      ],
      storyParagraphs: [
        "История ForexTraining Life началась с объединения трейдеров-практиков, каждый из которых прошёл долгий и тернистый путь на финансовых рынках. Мы лично столкнулись со всеми испытаниями торговли: высокой волатильностью, болезненными просадками, психологическим давлением и поиском по-настоящему рабочих правил.",
        "Вместо того чтобы сдаться после первых неудач, мы объединили наши знания, дисциплину и реальный рыночный опыт в единую систему. Постепенно хаос графиков превратился в чёткую и воспроизводимую методологию — так появилось сообщество ForexTraining Life для честного обучения, обмена сигналами и взаимной поддержки трейдеров.",
        "Благодаря нашему учителю, который организовал данное сообщество, с помощью наших учеников, которые достигли высот в трейдинге и продолжили работать с нами, мы смогли объединить усилия и создать собственный индикатор — он уже торгует на рынке больше 6 лет и сохраняет положительную статистику несмотря на изменения на рынке. На его основе наш алгоритм 24/7 ведёт продуманные сделки на таймфреймах H4 и H1 (интрадей и среднесрок), подтягивает стоп-лосс, переводит позиции в безубыток и подстраивается под любой депозит через копи-трейдинг.",
      ],
      counters: [
        { value: "17+", label: "Лет опыта команды", accent: "gold" },
        { value: "6+ лет", label: "Статистика индикатора", accent: "green" },
        { value: "H4 & H1", label: "Интрадей и среднесрок", accent: "green" },
        { value: "24/7", label: "Индикатор и Копи-трейдинг", accent: "gold" },
      ],
      schematic: {
        headerTag: "ВИЗУАЛЬНАЯ МОДЕЛЬ АНАЛИЗА",
        structureTab: "Рыночная структура",
        liquidityTab: "Ликвидность",
        optionsTab: "Опционы и Риск",
        structureDesc:
          "Определение импульсных сдвигов (BOS / CHoCH), баланса старших таймфреймов H4 и H1 перед поиском точной точки входа.",
        liquidityDesc:
          "Поиск скопления стоп-ордеров (BSL / SSL) и подтверждённой реакции от зоны интереса крупного участника рынка.",
        optionsDesc:
          "Сопоставление опционных уровней баланса с авто-сопровождением: трейлинг стоп-лосса, перевод в безубыток и строгий риск-менеджмент.",
      },
    },
    services: {
      badge: "ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА И ТЕРМИНАЛ",
      title: "Экосистема обучения и торговых решений",
      subtitle:
        "Системная программа подготовки трейдеров, ежедневные торговые сценарии в Telegram и сопровождение по копи-трейдингу.",
      education: {
        tag: "ОБУЧЕНИЕ ТРЕЙДИНГУ",
        title: "Обучение системному трейдингу",
        description:
          "Последовательный маршрут обучения для новичков и практикующих трейдеров: от понимания рыночной структуры до самостоятельного анализа графиков и управления рисками.",
        roadmapTitle: "Маршрут программы обучения",
        programTitle: "Модули программы:",
        modules: [
          "Анализ рыночной структуры и определение истинного тренда",
          "Опционные зоны и баланс спроса/предложения",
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
          "Углубление в опционный анализ, тонкости работы с XAU/USD и систематизацию собственной статистики сделок.",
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
        tag: "КОПИ-ТРЕЙДИНГ • ИНДИКАТОР СООБЩЕСТВА",
        title: "Индикатор для Копи-трейдинга и Алгоритм 24/7",
        subtitle:
          "Благодаря нашему учителю, который организовал данное сообщество, с помощью наших учеников, которые достигли высот в трейдинге и продолжили работать вместе, мы смогли объединить усилия и создать этот индикатор — он уже торгует на рынке больше 6 лет и имеет положительную статистику несмотря на изменения на рынке.",
        story:
          "Наш робот-советник работает на проверенных таймфреймах H4 и H1, открывая продуманные сделки как внутри дня (интрадей), так и в среднесрок. Алгоритм сам подтягивает стоп-лосс, переводит открытую позицию в безубыток и гибко подстраивается под любой размер депозита — для комфортного и системного копи-трейдинга.",
        points: [
          {
            title: "Индикатор учителя и учеников (6+ лет)",
            desc: "Создан учителем и сильнейшими учениками сообщества: торгует на рынке больше 6 лет с положительной статистикой несмотря на рыночные изменения.",
          },
          {
            title: "Таймфреймы H4 и H1",
            desc: "Робот открывает и закрывает продуманные сделки как интрадей, так и в среднесрок без лишнего рыночного шума.",
          },
          {
            title: "Трейлинг Stop-Loss и Безубыток",
            desc: "Алгоритм автоматически подтягивает стоп-лосс по движению цены и переводит сделки в безубыток для защиты капитала.",
          },
          {
            title: "Под любой депозит • 24/7",
            desc: "Советник подстраивается под объём любого депозита и ведёт торговлю круглые сутки в формате копи-трейдинга.",
          },
        ],
        ctaLabel: "Подключиться к копи-трейдингу",
        disclaimer:
          "Торговля на финансовых рынках сопряжена с рисками. Подробности подключения к копи-трейдингу и статистику индикатора уточняйте в Telegram @kealem777.",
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
        "Реальные текстовые отзывы наших учеников и подписчиков, а также оригинальные скриншоты сделок и переписок из Telegram-канала. Видеоотзывы и подробные истории будут добавляться постепенно.",
      comingSoonTag: "СКОРО",
      publishedTag: "ОПУБЛИКОВАНО",
      clickToZoom: "Нажмите для увеличения",
      closePreview: "Закрыть",
      videoSoonNote: "Видеоотзывы участников сейчас монтируются и будут постепенно добавлены в эту вкладку.",
      storySoonNote: "Развёрнутые кейсы и истории пути наших учеников будут добавляться сюда по мере публикации.",
      cards: [
        {
          kind: "text",
          tag: "ТЕКСТОВЫЕ ОТЗЫВЫ",
          title: "Текстовые отклики участников",
          desc: "Подробные письменные отзывы выпускников программы обучения и подписчиков аналитического канала.",
          meta: "4 реальных отзыва",
        },
        {
          kind: "screenshot",
          tag: "СКРИНШОТЫ",
          title: "Скриншоты разборов и переписок",
          desc: "Оригинальные скриншоты торговых ордеров, разборов и сообщений из Telegram-сообщества.",
          meta: "6 скриншотов",
        },
        {
          kind: "video",
          tag: "ВИДЕООТЗЫВЫ",
          title: "Видеоотзывы трейдеров",
          desc: "Живые видеокомментарии участников о процессе обучения, дисциплине и применении методологии на практике.",
          meta: "Добавим постепенно",
        },
        {
          kind: "story",
          tag: "ИСТОРИИ УЧЕНИКОВ",
          title: "Истории пути в трейдинге",
          desc: "Развёрнутые истории развития учеников: от устранения хаотичных входов до системного риск-менеджмента.",
          meta: "Добавим постепенно",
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
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      slogan: "Trade and earn together with us",
      skip: "Skip",
      enterSite: "Enter Website",
    },
    nav: {
      subtitle: "Forex & Crypto Channel",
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
      badge: "Forex & Crypto Channel • Trading Community & Signals",
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      welcomeLine: "Forex & Crypto Channel • Trading Community • 17+ Years",
      animatedTitle: "ForexTraining Life",
      slogan: "A community of people who truly care about trading",
      subtitle:
        "A dedicated channel and community of traders who trade actively, teach others, share market structure and options analytics, provide trading signals, and run 24/7 copy trading.",
      ctaEducation: "Education",
      ctaSignals: "Trading Signals",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Market Focus", value: "XAU/USD • Forex • Crypto" },
        { label: "Team Track Record", value: "17+ yrs • 6+ yr Indicator" },
        { label: "Community", value: "Education • Signals • Copy Trading" },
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
    liveCharts: {
      badge: "TRADINGVIEW • REAL-TIME",
      title: "Live TradingView Charts & Real-Time Quotes",
      subtitle:
        "Switch between major Forex pairs, Gold XAU/USD, and top Cryptocurrencies — the interactive chart and ticker tape stream live market updates.",
      openFullChart: "Open on TradingView",
      liveStatus: "TradingView Live Feed",
      selectPairLabel: "Select instrument:",
    },
    about: {
      badge: "OUR COMMUNITY • STORY & METHODOLOGY",
      title: "Community Story: From a Thorny Path to Systematic Trading",
      subtitle:
        "A union of practicing traders who went through a tough, thorny journey in the markets, pooled their knowledge to organize community training, and built a proprietary copy-trading indicator.",
      methodTag: "COLLECTIVE EXPERIENCE",
      authorName: "ForexTraining Life Community",
      authorRole: "Union of Practicing Traders • Education • Copy Trading",
      pillars: [
        {
          title: "Community Training by Practitioners",
          desc: "A step-by-step program from scratch: from trading psychology and market structure to consistent results in Forex and Crypto.",
        },
        {
          title: "Mentor & Students Indicator (6+ Years Live)",
          desc: "Thanks to our teacher who founded this community and top students who continued working together, this indicator has traded 6+ years with positive statistics.",
        },
        {
          title: "Automated Algorithm & Copy Trading (H4 / H1)",
          desc: "Powered by our indicator: executes intraday & swing trades, trails Stop-Loss, sets breakeven, and adapts to any deposit 24/7.",
        },
      ],
      storyParagraphs: [
        "ForexTraining Life began when a group of practicing traders—each of whom had walked a long and thorny path across financial markets—decided to join forces. Everyone in our core team went through the hardest lessons of trading firsthand: high volatility, painful drawdowns, emotional pressure, and the long search for rules that truly endure.",
        "Instead of stopping at early setbacks, we gathered all our hard-won knowledge, discipline, and practical market experience into one unified system. Step by step, chart chaos turned into a clear, repeatable methodology — giving birth to ForexTraining Life, a community built around honest trader education, market signals, and mutual support.",
        "Thanks to our teacher who organized this community and the students who reached high mastery in trading and continued working alongside us, we joined forces to create a proprietary copy-trading indicator that has already been trading live for over 6 years with positive statistics despite changing markets. Built on top of this indicator, our automated algorithm operates 24/7 on H4 and H1 timeframes, managing intraday and swing entries, trailing Stop-Loss, securing breakeven, and scaling smoothly to any deposit size.",
      ],
      counters: [
        { value: "17+", label: "Years Combined Experience", accent: "gold" },
        { value: "6+ yrs", label: "Indicator Track Record", accent: "green" },
        { value: "H4 & H1", label: "Intraday & Swing", accent: "green" },
        { value: "24/7", label: "Indicator & Copy Trading", accent: "gold" },
      ],
      schematic: {
        headerTag: "ANALYTICAL FRAMEWORK MODEL",
        structureTab: "Market Structure",
        liquidityTab: "Liquidity",
        optionsTab: "Options & Risk",
        structureDesc:
          "Mapping structural shifts (BOS / CHoCH) across H4 and H1 timeframes before defining precise trade bias.",
        liquidityDesc:
          "Locating resting stop pools (BSL / SSL) and waiting for confirmed reaction from institutional zones.",
        optionsDesc:
          "Aligning options balance levels with automated execution: Stop-Loss trailing, breakeven protection, and strict risk control.",
      },
    },
    services: {
      badge: "EDUCATION PLATFORM & TERMINAL",
      title: "Ecosystem for Education & Trading Execution",
      subtitle:
        "A structured learning curriculum, daily trading scenarios in Telegram, and risk-controlled copy trading.",
      education: {
        tag: "TRADING EDUCATION",
        title: "Systematic Trading Education",
        description:
          "A clear learning path from foundational market mechanics and structure to independent chart analysis and risk management.",
        roadmapTitle: "Learning Curriculum Roadmap",
        programTitle: "Program Modules:",
        modules: [
          "Market structure analysis and true trend identification",
          "Options balance zones and supply/demand dynamics",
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
          "Deeper focus on options levels, XAU/USD execution nuances, and systematic trade journaling.",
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
        tag: "COPY TRADING • COMMUNITY INDICATOR",
        title: "Copy-Trading Indicator & 24/7 Automated Algorithm",
        subtitle:
          "Thanks to our teacher who organized this community and our students who reached high mastery in trading and continued working together, we united our efforts to create an indicator that has traded live for over 6 years with positive statistics despite changing markets.",
        story:
          "Operating on H4 and H1 timeframes, the algorithm executes disciplined intraday and swing setups. It automatically trails Stop-Loss, moves positions to breakeven, and scales smoothly to any deposit size — letting you participate seamlessly through 24/7 Copy Trading.",
        points: [
          {
            title: "Mentor & Students Core (6+ yrs)",
            desc: "Driven by our indicator created by our teacher and accomplished students, trading 6+ years with positive statistics across changing markets.",
          },
          {
            title: "H4 & H1 Timeframes",
            desc: "Opens and closes thoughtful intraday and medium-term swing trades filtered from market noise.",
          },
          {
            title: "Trailing SL & Breakeven",
            desc: "Automatically trails Stop-Loss behind favorable price action and locks positions at breakeven.",
          },
          {
            title: "Any Deposit Size • 24/7",
            desc: "Our advisor adapts position sizing to any deposit and operates continuously via Copy Trading.",
          },
        ],
        ctaLabel: "Join Copy Trading",
        disclaimer:
          "Trading involves financial risk; past performance does not guarantee future results. Contact us on Telegram @kealem777 for copy-trading connection details.",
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
        "Real written reviews from our students and channel subscribers alongside original trade and Telegram screenshots. Video reviews and detailed student stories are being added gradually.",
      comingSoonTag: "SOON",
      publishedTag: "VERIFIED",
      clickToZoom: "Click to enlarge",
      closePreview: "Close",
      videoSoonNote: "Video testimonials from our community members are currently being prepared and will appear here soon.",
      storySoonNote: "Detailed trader progress stories will be added here gradually as they are published.",
      cards: [
        {
          kind: "text",
          tag: "TEXT REVIEWS",
          title: "Written Trader Feedback",
          desc: "Detailed written impressions from course students and subscribers of our trading channel.",
          meta: "4 real reviews",
        },
        {
          kind: "screenshot",
          tag: "SCREENSHOTS",
          title: "Chart & Chat Screenshots",
          desc: "Original screenshots of trade setups, breakdowns, and Telegram community updates.",
          meta: "6 screenshots",
        },
        {
          kind: "video",
          tag: "VIDEO REVIEWS",
          title: "Video Testimonials",
          desc: "Authentic video feedback from traders sharing their learning experience and risk discipline.",
          meta: "Adding gradually",
        },
        {
          kind: "story",
          tag: "STUDENT STORIES",
          title: "Student Progress Stories",
          desc: "In-depth journeys from eliminating chaotic entries to building a systematic trading process.",
          meta: "Adding gradually",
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
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      slogan: "Bizimle birlikte işlem yapın ve kazanın",
      skip: "Geç",
      enterSite: "Siteye Gir",
    },
    nav: {
      subtitle: "Forex & Crypto Channel",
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
      badge: "Forex & Crypto Channel • Trading Community & Signals",
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      welcomeLine: "Forex & Crypto Channel • Trader Topluluğu • 17+ Yıl",
      animatedTitle: "ForexTraining Life",
      slogan: "Trading'e gönül veren insanların buluştuğu topluluk",
      subtitle:
        "Aktif işlem yapan, eğitim veren, piyasa yapısı ve opsiyon analizleri ile günlük sinyaller paylaşan ve 6+ yıllık indikatörle 7/24 kopya işlem sunan trader topluluğu.",
      ctaEducation: "Eğitim",
      ctaSignals: "İşlem Sinyalleri",
      ctaCopyTrading: "Kopya İşlem",
      highlights: [
        { label: "Piyasa Odağı", value: "XAU/USD • Forex • Kripto" },
        { label: "Ekip Tecrübesi", value: "17+ Yıl • İndikatör 6+ Yıl" },
        { label: "Topluluk", value: "Eğitim • Sinyaller • Kopya İşlem" },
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
    liveCharts: {
      badge: "TRADINGVIEW • GERÇEK ZAMANLI",
      title: "Canlı TradingView Grafikleri ve Piyasa Kurları",
      subtitle:
        "Başlıca Forex pariteleri, Altın XAU/USD ve önde gelen kripto paralar arasında geçiş yapın — etkileşimli grafik ve bant akışı gerçek zamanlı güncellenir.",
      openFullChart: "TradingView'de Aç",
      liveStatus: "Canlı TradingView Akışı",
      selectPairLabel: "Enstrüman seçin:",
    },
    about: {
      badge: "TOPLULUĞUMUZ • HİKAYE VE METODOLOJİ",
      title: "Topluluğumuzun Hikayesi: Zorlu Yollardan Sistematik Trading'e",
      subtitle:
        "Piyasalarda çetin ve dikenli bir yoldan geçen, tüm bilgi ve tecrübelerini topluluk eğitimi için birleştiren ve ortak emekle kopya işlem indikatörünü geliştiren aktif trader birliği.",
      methodTag: "ORTAK TECRÜBE",
      authorName: "ForexTraining Life Topluluğu",
      authorRole: "Aktif Trader Birliği • Eğitim • Kopya İşlem",
      pillars: [
        {
          title: "Uygulayıcılardan Topluluk Eğitimi",
          desc: "Sıfırdan Forex ve Kripto öğrenmek isteyenler için psikoloji, piyasa yapısı ve risk yönetimini kapsayan adım adım eğitim programı.",
        },
        {
          title: "Öğretmen ve Öğrenci İndikatörü (6+ Yıl)",
          desc: "Topluluğu kuran öğretmenimiz ve başarıya ulaşıp bizimle çalışmaya devam eden öğrencilerimizle oluşturulan, 6 yılı aşkın süredir pozitif çalışan indikatör.",
        },
        {
          title: "Otomatik Algoritma ve Kopya İşlem (H4 / H1)",
          desc: "İndikatörümüz üzerine kurulu robot danışman: gün içi ve orta vadeli işlemler açar, Stop-Loss takip eder, başabaşa çeker ve 7/24 her bakiyeye uyum sağlar.",
        },
      ],
      storyParagraphs: [
        "ForexTraining Life'ın hikayesi, her biri finans piyasalarında uzun ve dikenli bir yoldan geçmiş aktif traderların güçlerini birleştirmesiyle başladı. Ekibimizdeki herkes ticaretin en zorlu sınavlarını bizzat yaşadı: yüksek volatilite, ağır düşüşler, psikolojik baskı ve gerçekten işe yarayan kuralların arayışı.",
        "İlk zorluklarda pes etmek yerine yıllar içinde biriktirdiğimiz tüm bilgi, disiplin ve gerçek işlem tecrübesini tek bir sistemde topladık. Zamanla grafiklerdeki karmaşa net ve tekrarlanabilir bir metodolojiye dönüştü — böylece şeffaf bir topluluk eğitimi, sinyaller ve karşılıklı destek sunan ForexTraining Life doğdu.",
        "Bu topluluğu kuran öğretmenimiz ve trading'de üstün başarıya ulaşarak bizimle çalışmaya devam eden öğrencilerimiz sayesinde güçlerimizi birleştirip 6 yılı aşkın süredir değişen piyasalara rağmen pozitif istatistikle çalışan özgün indikatörümüzü oluşturduk. Bu indikatör temelinde çalışan otomatik algoritmamız, H4 ve H1 zaman dilimlerinde 7/24 gün içi ve orta vadeli işlemler açar, Stop-Loss'u takip edip başabaşa çeker ve her depozito büyüklüğüne uyum sağlar.",
      ],
      counters: [
        { value: "17+", label: "Ekibin Toplam Tecrübesi", accent: "gold" },
        { value: "6+ yıl", label: "İndikatör İstatistiği", accent: "green" },
        { value: "H4 & H1", label: "Gün İçi ve Orta Vade", accent: "green" },
        { value: "24/7", label: "İndikatör ve Kopya İşlem", accent: "gold" },
      ],
      schematic: {
        headerTag: "ANALİTİK YAPI MODELİ",
        structureTab: "Piyasa Yapısı",
        liquidityTab: "Likidite",
        optionsTab: "Opsiyon ve Risk",
        structureDesc:
          "İşlem yönünü belirlemeden önce H4 ve H1 zaman dilimlerindeki yapısal kırılımların (BOS / CHoCH) haritalanması.",
        liquidityDesc:
          "Stop emir havuzlarının (BSL / SSL) belirlenmesi ve kurumsal ilgi bölgesinden teyitli tepki beklenilmesi.",
        optionsDesc:
          "Opsiyon denge seviyelerinin otomatik Stop-Loss takibi, başabaş koruması ve disiplinli risk yönetimiyle birleştirilmesi.",
      },
    },
    services: {
      badge: "EĞİTİM PLATFORMU VE TERMİNAL",
      title: "Eğitim ve İşlem Kararları Ekosistemi",
      subtitle:
        "Yapılandırılmış trader eğitimi, Telegram'da günlük işlem senaryoları ve risk kontrollü kopya işlem altyapısı.",
      education: {
        tag: "TRADİNG EĞİTİMİ",
        title: "Sistematik Trading Eğitimi",
        description:
          "Piyasa mekaniğini ve yapısını anlamaktan bağımsız grafik analizine ve risk yönetimine uzanan net eğitim rotası.",
        roadmapTitle: "Eğitim Yol Haritası",
        programTitle: "Program Modülleri:",
        modules: [
          "Piyasa yapısı analizi ve gerçek trendin belirlenmesi",
          "Opsiyon bölgeleri ve arz/talep dengesi",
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
          "Opsiyon seviyeleri, XAU/USD uygulama incelikleri ve işlem istatistiklerinin sistematikleştirilmesi.",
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
        tag: "KOPYA İŞLEM • TOPLULUK İNDİKATÖRÜ",
        title: "Kopya İşlem İndikatörü ve 7/24 Otomatik Algoritma",
        subtitle:
          "Bu topluluğu kuran öğretmenimiz ve trading'de başarıya ulaşarak bizimle çalışmaya devam eden öğrencilerimiz sayesinde güçlerimizi birleştirip 6 yılı aşkın süredir pozitif istatistikle çalışan indikatörümüzü oluşturduk.",
        story:
          "Robot danışmanımız H4 ve H1 zaman dilimlerinde çalışarak hem gün içi (intraday) hem de orta vadeli işlemler gerçekleştirir. Stop-Loss seviyesini otomatik takip eder, pozisyonu başabaş noktasına çeker ve her büyüklükteki depozitoya uyum sağlayarak 7/24 kopya işlem ile kazanç sağlar.",
        points: [
          {
            title: "Öğretmen ve Öğrenci Emeği (6+ yıl)",
            desc: "Piyasa değişimlerine rağmen altı yılı aşkın süredir pozitif istatistiğe sahip topluluk indikatörümüze dayanır.",
          },
          {
            title: "H4 ve H1 Zaman Dilimleri",
            desc: "Hem gün içi hem orta vadeli düşünülmüş işlemleri otomatik olarak açar ve kapatır.",
          },
          {
            title: "Trailing Stop ve Başabaş",
            desc: "Fiyat hareketine göre Stop-Loss'u yukarı/aşağı çeker ve işlemi otomatik olarak başabaşa taşır.",
          },
          {
            title: "Her Depozitoya Uygun • 7/24",
            desc: "Robot danışman her hesap bakiyesine uyum sağlar ve kopya işlem ile kesintisiz çalışır.",
          },
        ],
        ctaLabel: "Kopya İşleme Katıl",
        disclaimer:
          "Finansal piyasalarda işlem yapmak risk içerir; geçmiş sonuçlar gelecekteki getiriyi garanti etmez. Kopya işlem bağlantısı için Telegram: @kealem777.",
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
        "Öğrencilerimizin ve takipçilerimizin gerçek yazılı yorumları ile Telegram kanalımızdan orijinal işlem ve sohbet ekran görüntüleri. Video yorumlar ve hikayeler kademeli olarak eklenecektir.",
      comingSoonTag: "YAKINDA",
      publishedTag: "YAYINLANDI",
      clickToZoom: "Büyütmek için tıklayın",
      closePreview: "Kapat",
      videoSoonNote: "Topluluk üyelerimizin video yorumları hazırlanıyor ve yakında bu sekmede yayınlanacaktır.",
      storySoonNote: "Öğrencilerimizin detaylı gelişim hikayeleri yayınlandıkça buraya eklenecektir.",
      cards: [
        {
          kind: "text",
          tag: "YAZILI YORUMLAR",
          title: "Yazılı Üye Değerlendirmeleri",
          desc: "Eğitim öğrencilerimizin ve analiz kanalı takipçilerinin detaylı yazılı geri bildirimleri.",
          meta: "4 gerçek yorum",
        },
        {
          kind: "screenshot",
          tag: "EKRAN GÖRÜNTÜLERİ",
          title: "Grafik ve Sohbet Görüntüleri",
          desc: "Telegram topluluğundan orijinal işlem emirleri, analizler ve sohbet ekran görüntüleri.",
          meta: "6 ekran görüntüsü",
        },
        {
          kind: "video",
          tag: "VİDEO YORUMLAR",
          title: "Video Geri Bildirimler",
          desc: "Eğitim sürecini ve risk disiplinini paylaşan traderların gerçek video yorumları.",
          meta: "Kademeli eklenecek",
        },
        {
          kind: "story",
          tag: "ÖĞRENCİ HİKAYELERİ",
          title: "Öğrenci Gelişim Hikayeleri",
          desc: "Rastgele işlemlerden sistematik risk yönetimine uzanan öğrenci deneyim hikayeleri.",
          meta: "Kademeli eklenecek",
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
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      slogan: "Opera y gana junto con nosotros",
      skip: "Saltar",
      enterSite: "Entrar al sitio",
    },
    nav: {
      subtitle: "Forex & Crypto Channel",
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
      badge: "Forex & Crypto Channel • Trading Community & Signals",
      academyLabel: "Forex & Crypto Channel • Trading Community & Signals",
      welcomeLine: "Forex & Crypto Channel • Comunidad de traders • 17+ años",
      animatedTitle: "ForexTraining Life",
      slogan: "Una comunidad de personas apasionadas por el trading",
      subtitle:
        "Un canal y comunidad viva de traders que operan, enseñan, comparten análisis de estructura y opciones, publican señales diarias y ofrecen copy trading con nuestro indicador (6+ años).",
      ctaEducation: "Formación",
      ctaSignals: "Señales de Trading",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Enfoque de mercado", value: "XAU/USD • Forex • Cripto" },
        { label: "Experiencia", value: "17+ años • Indicador 6+ años" },
        { label: "Comunidad", value: "Formación • Señales • Copy Trading" },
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
    liveCharts: {
      badge: "TRADINGVIEW • TIEMPO REAL",
      title: "Gráficos y Cotizaciones TradingView en Tiempo Real",
      subtitle:
        "Cambia al instante entre los principales pares Forex, Oro XAU/USD y criptomonedas — el gráfico interactivo y la cinta de precios se actualizan en vivo.",
      openFullChart: "Abrir en TradingView",
      liveStatus: "Flujo TradingView en vivo",
      selectPairLabel: "Selecciona un instrumento:",
    },
    about: {
      badge: "NUESTRA COMUNIDAD • HISTORIA Y METODOLOGÍA",
      title: "Historia de nuestra comunidad: de un camino difícil al trading sistemático",
      subtitle:
        "Unión de traders en activo que superaron un camino lleno de obstáculos, reunieron todo su conocimiento y experiencia para formar a la comunidad y crearon juntos un indicador propio para copy trading.",
      methodTag: "EXPERIENCIA COLECTIVA",
      authorName: "Comunidad ForexTraining Life",
      authorRole: "Unión de Traders Profesionales • Formación • Copy Trading",
      pillars: [
        {
          title: "Formación comunitaria paso a paso",
          desc: "Programa integral desde cero: psicología, estructura de mercado y control de riesgo para operar con consistencia en Forex y Cripto.",
        },
        {
          title: "Indicador de maestro y alumnos (6+ años)",
          desc: "Gracias a nuestro maestro que organizó esta comunidad y a los alumnos que alcanzaron gran nivel y siguieron trabajando juntos, lleva más de 6 años con estadística positiva.",
        },
        {
          title: "Algoritmo automático y Copy Trading (H4 / H1)",
          desc: "Basado en nuestro indicador: opera intradía y swing, ajusta Stop-Loss, mueve a breakeven y se adapta a cualquier depósito 24/7.",
        },
      ],
      storyParagraphs: [
        "La historia de ForexTraining Life nació de la unión de traders en activo que recorrieron un camino largo y espinoso en los mercados financieros. Cada miembro de nuestro equipo vivió en primera persona las pruebas más duras del trading: volatilidad extrema, rachas difíciles, presión psicológica y la búsqueda incansable de reglas realmente sólidas.",
        "En lugar de rendirnos ante los tropiezos iniciales, reunimos todo nuestro conocimiento, disciplina y experiencia real en un único sistema. Poco a poco el caos de los gráficos se transformó en una metodología clara y reproducible — así surgió la comunidad ForexTraining Life para brindar formación honesta, señales y apoyo mutuo.",
        "Gracias a nuestro maestro que organizó esta comunidad y a los alumnos que alcanzaron la excelencia en el trading y siguieron trabajando con nosotros, unimos esfuerzos para crear un indicador propio que opera desde hace más de 6 años con estadística positiva pese a los cambios del mercado. Sobre ese indicador opera nuestro algoritmo automático 24/7 en marcos H4 y H1, gestionando entradas intradía y swing, ajustando el Stop-Loss, protegiendo en breakeven y adaptándose a cualquier cuenta.",
      ],
      counters: [
        { value: "17+", label: "Años de experiencia conjunta", accent: "gold" },
        { value: "6+ años", label: "Historial del indicador", accent: "green" },
        { value: "H4 & H1", label: "Intradía y Swing", accent: "green" },
        { value: "24/7", label: "Indicador y Copy Trading", accent: "gold" },
      ],
      schematic: {
        headerTag: "MODELO VISUAL DE ANÁLISIS",
        structureTab: "Estructura",
        liquidityTab: "Liquidez",
        optionsTab: "Opciones y Riesgo",
        structureDesc:
          "Identificación de quiebres estructurales (BOS / CHoCH) en marcos H4 y H1 antes de buscar entrada.",
        liquidityDesc:
          "Localización de piscinas de stops (BSL / SSL) y confirmación de reacción en zonas de interés institucional.",
        optionsDesc:
          "Integración de niveles de opciones con gestión automática: trailing de Stop-Loss, breakeven y control de riesgo.",
      },
    },
    services: {
      badge: "PLATAFORMA EDUCATIVA Y TERMINAL",
      title: "Ecosistema de Formación y Ejecución",
      subtitle:
        "Ruta formativa estructurada, escenarios diarios en Telegram y copy trading con control de riesgo.",
      education: {
        tag: "FORMACIÓN EN TRADING",
        title: "Formación en Trading Sistemático",
        description:
          "Recorrido ordenado desde la mecánica y estructura del mercado hasta el análisis independiente y la gestión del riesgo.",
        roadmapTitle: "Ruta del programa de formación",
        programTitle: "Módulos del programa:",
        modules: [
          "Análisis de la estructura del mercado e identificación de la tendencia real",
          "Zonas de opciones y equilibrio entre oferta y demanda",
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
          "Profundización en niveles de opciones, operativa en XAU/USD y sistematización estadística.",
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
        tag: "COPY TRADING • INDICADOR DE LA COMUNIDAD",
        title: "Indicador de Copy Trading y Algoritmo Automático 24/7",
        subtitle:
          "Gracias a nuestro maestro que organizó esta comunidad y a los alumnos que alcanzaron gran nivel y siguieron trabajando juntos, unimos esfuerzos para crear un indicador que lleva más de 6 años operando con estadística positiva pese a los cambios del mercado.",
        story:
          "Nuestro robot asesor opera en los marcos temporales H4 y H1 ejecutando entradas meditadas tanto intradía como swing. Ajusta automáticamente el Stop-Loss, mueve la posición a breakeven y se adapta a cualquier tamaño de depósito mediante Copy Trading continuo.",
        points: [
          {
            title: "Creado por maestro y alumnos (6+ años)",
            desc: "Impulsado por el indicador desarrollado por nuestro maestro y alumnos destacados con más de seis años de estadística positiva.",
          },
          {
            title: "Temporalidades H4 y H1",
            desc: "Abre y cierra operaciones meditadas tanto intradía como a medio plazo filtrando el ruido.",
          },
          {
            title: "Trailing Stop y Breakeven",
            desc: "El algoritmo ajusta el Stop-Loss siguiendo el precio y protege cada operación en breakeven.",
          },
          {
            title: "Cualquier depósito • 24/7",
            desc: "El robot se adapta al capital de cualquier cuenta y opera de forma continua por Copy Trading.",
          },
        ],
        ctaLabel: "Conectar Copy Trading",
        disclaimer:
          "Operar en mercados financieros implica riesgo; resultados pasados no garantizan rentabilidad futura. Consulta la conexión por Telegram: @kealem777.",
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
        "Reseñas reales de nuestros alumnos y suscriptores junto con capturas originales de operaciones y mensajes de Telegram. Las video-reseñas e historias se irán añadiendo gradualmente.",
      comingSoonTag: "PRONTO",
      publishedTag: "PUBLICADO",
      clickToZoom: "Haz clic para ampliar",
      closePreview: "Cerrar",
      videoSoonNote: "Los testimonios en video de nuestros miembros están en preparación y aparecerán aquí pronto.",
      storySoonNote: "Las historias completas de progreso de nuestros alumnos se publicarán aquí gradualmente.",
      cards: [
        {
          kind: "text",
          tag: "RESEÑAS DE TEXTO",
          title: "Opiniones escritas de alumnos",
          desc: "Testimonios detallados de participantes del curso y suscriptores del canal.",
          meta: "4 reseñas reales",
        },
        {
          kind: "screenshot",
          tag: "CAPTURAS",
          title: "Capturas de gráficos y chat",
          desc: "Capturas reales de órdenes de trading, análisis y conversaciones en Telegram.",
          meta: "6 capturas",
        },
        {
          kind: "video",
          tag: "VIDEO-RESEÑAS",
          title: "Testimonios en video",
          desc: "Comentarios reales en video sobre el aprendizaje, disciplina y práctica.",
          meta: "Próximamente",
        },
        {
          kind: "story",
          tag: "HISTORIAS DE ALUMNOS",
          title: "Historias de evolución",
          desc: "Recorridos reales de alumnos: desde evitar entradas impulsivas hasta operar con gestión de riesgo.",
          meta: "Próximamente",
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
