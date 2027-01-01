export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
  views?: string;
  badge?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

export const siteConfig = {
  basePath,
  name: "ForexTraining Life",
  shortName: "FTL Trading",
  tagline: "Forex & Crypto Channel • Trading Community & Signals",
  description:
    "Профессиональный трейдинг на рынках Forex и Криптовалют. Системный анализ рынка, работа с золотом XAU/USD, обучение осознанной торговле и ежедневные торговые сигналы.",
  url: "https://forextraininglife.pro",

  // Флаги управления блоками (легкое включение/отключение без правки кода)
  features: {
    showAuthorPhoto: false, // Слот для фото автора в блоке «17 лет в рынке» (пока скрыт)
    showPricing: false,     // Вкладка и блок «Тарифы и цены» (пока отключены по ТЗ)
    enableIntroPreloader: true,
  },

  // Ссылки на соцсети и контакты
  socials: {
    telegram: {
      label: "Telegram",
      handle: "@InfoForexTrainingLife",
      url: "https://t.me/InfoForexTrainingLife",
    },
    // Личный Telegram для вопросов по обучению
    telegramPersonal: {
      label: "Personal Telegram",
      handle: "@EminForexTrainingLife",
      url: "https://t.me/EminForexTrainingLife",
    },
    // Telegram для копи-трейдинга и подключения алгоритма
    telegramCopyTrading: {
      label: "Copy Trading Telegram",
      handle: "@kealem777",
      url: "https://t.me/kealem777",
    },
    // Дополнительная внешняя ссылка на копитрейдинг
    copyTradingExternalUrl: "https://t.me/kealem777",
    // Независимый публичный JSON-поток статистики (выгружается с VPS каждые 5 мин без брокера, номера счёта и слова Demo)
    copyTradingStatsUrl:
      "https://raw.githubusercontent.com/arkanumsport-create/vitanex-live-stats/main/stats.json",
    // Запасные поля Myfxbook (не используются при наличии copyTradingStatsUrl)
    copyTradingWidgetUrl: "",
    copyTradingAccountId: "",
    youtube: {
      label: "YouTube",
      handle: "@forextraininglife",
      url: "https://www.youtube.com/@forextraininglife",
      channelId: "UCmlM0-hINj2rtKMa0kbzmUg",
      feedUrl:
        "https://raw.githubusercontent.com/arkanumsport-create/vitanex-live-stats/main/youtube.json",
    },
    instagram: {
      label: "Instagram",
      handle: "@eminalischev",
      url: "https://www.instagram.com/eminalischev?bqrl=MTl1djF2ZDA0Z3d0",
    },
  },

  // Наши торговые продукты и внешние инструменты
  products: {
    tradeSizeUrl: "https://arkanumsport-create.github.io/tradesize/",
  },

  // Навигация в шапке (Sticky Header)
  navItems: [
    { label: "О проекте", href: "#about" },
    { label: "Обучение", href: "#education" },
    { label: "Сигналы и Прогнозы", href: "#signals" },
    { label: "Обзор рынка", href: "#market-review" },
    { label: "Контакты", href: "#contacts" },
  ],

  // Блок 2: Первый экран (Hero Section)
  hero: {
    badge: "Forex & Crypto Channel • Trading Community & Signals",
    animatedTitle: "Добро пожаловать на наш сайт ForexTraining Life",
    subtitle:
      "Канал и сообщество неравнодушных к трейдингу людей: торговля на рынках Forex и Криптовалют, системный анализ рыночной структуры и опционов, обучение, ежедневные прогнозы и копи-трейдинг.",
    primaryCta: {
      label: "Получать сигналы в Telegram",
      href: "https://t.me/InfoForexTrainingLife",
    },
    secondaryCta: {
      label: "Смотреть обзор рынка",
      href: "#market-review",
    },
    highlights: [
      { label: "Фокус рынка", value: "XAU/USD • Forex • Crypto" },
      { label: "Методология", value: "Опционы + Техническая картина" },
      { label: "Аналитика", value: "Еженедельные и дневные разборы" },
    ],
  },

  // Бегущая строка котировок (Ticker Tape)
  tickers: [
    {
      symbol: "XAU/USD",
      name: "Золото / Доллар США",
      price: "2,718.45",
      change: "+1.42%",
      isPositive: true,
      isGold: true,
    },
    {
      symbol: "EUR/USD",
      name: "Евро / Доллар США",
      price: "1.0548",
      change: "+0.28%",
      isPositive: true,
      isGold: false,
    },
    {
      symbol: "GBP/USD",
      name: "Фунт / Доллар США",
      price: "1.2694",
      change: "-0.19%",
      isPositive: false,
      isGold: false,
    },
    {
      symbol: "BTC/USDT",
      name: "Bitcoin / Tether",
      price: "96,420.00",
      change: "+3.85%",
      isPositive: true,
      isGold: false,
    },
    {
      symbol: "ETH/USDT",
      name: "Ethereum / Tether",
      price: "3,485.60",
      change: "+2.14%",
      isPositive: true,
      isGold: false,
    },
    {
      symbol: "WTI OIL",
      name: "Нефть WTI",
      price: "69.85",
      change: "-0.64%",
      isPositive: false,
      isGold: false,
    },
  ],

  // Блок 3: Об авторе и истории проекта («17 лет в рынке»)
  about: {
    badge: "ЭКСПЕРТИЗА И ИСТОРИЯ ПРОЕКТА",
    title: "17 лет в рынке: системный трейдинг без иллюзий",
    subtitle:
      "От первых сделок на классическом валютном рынке до создания методологии анализа рыночной структуры, опционных уровней и риск-менеджмента.",
    authorPhotoPath: "/author-placeholder.jpg",
    authorName: "Сообщество ForexTraining Life",
    authorRole: "Объединение трейдеров-практиков • Обучение • Копи-трейдинг",
    storyParagraphs: [
      "Трейдеры-практики с 17+ летним опытом реальной торговли на финансовых рынках (Forex, металлы XAU/USD, нефть WTI и Криптовалюты).",
      "За годы работы пройден полный путь от классического технического анализа до создания собственной торговой системы, объединяющей рыночную структуру, опционный анализ и строгий математический контроль рисков.",
      "Сегодня ForexTraining Life — это канал и сообщество людей, неравнодушных к трейдингу: обучение, обзоры рынка, сигналы, командный индикатор и копи-трейдинг.",
    ],
    counters: [
      { value: "17+", label: "Лет опыта учителя", accent: "gold" },
      { value: "Forex & Crypto", label: "Ключевые рынки и XAU/USD", accent: "green" },
      { value: "Weekly & Daily", label: "Еженедельные видеоразборы", accent: "green" },
      { value: "24/7", label: "Поддержка Telegram-комьюнити", accent: "gold" },
    ],
  },

  // Блок 4: Направления работы (Обучение + Сигналы и Прогнозы)
  services: {
    badge: "НАПРАВЛЕНИЯ РАБОТЫ",
    title: "Комплексная экосистема для трейдера",
    subtitle:
      "Два ключевых направления по модели закрытого клуба: фундаментальное обучение пониманию рынка и ежедневная практическая работа по сигналам.",
    education: {
      tag: "ОБУЧЕНИЕ ТРЕЙДИНГУ",
      title: "Обучение системному трейдингу",
      description:
        "Структурированная программа подготовки для тех, кто хочет самостоятельно читать график, понимать логику крупного игрока и торговать с математическим перевесом.",
      modules: [
        "Анализ рыночной структуры и определение истинного тренда",
        "Опционные уровни CME",
        "Профессиональный риск-менеджмент и психология",
        "Фундаментальный анализ рынка и чтение экономического календаря",
        "Smart Money в техническом анализе",
        "Price Action: свечные и графические паттерны",
        "Уровни сопротивления и поддержки, динамические уровни сопротивления и поддержки",
      ],
      formats: [
        "Пошаговые видеоуроки без воды",
        "Проверка и разбор домашних заданий на реальных графиках",
        "Живые сессии вопросов-ответов и разбор ошибок",
      ],
      ctaLabel: "Узнать об обучении в Telegram",
      ctaHref: "https://t.me/EminForexTrainingLife",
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
      ctaHref: "https://t.me/InfoForexTrainingLife",
      sampleSignal: {
        channelName: "ForexTraining Life | Сигналы & Аналитика",
        handle: "@InfoForexTrainingLife",
        time: "Сегодня, 10:15 МСК",
        pair: "XAU/USD (GOLD)",
        direction: "BUY LIMIT / LONG",
        entry: "2,708.50 – 2,711.00",
        stopLoss: "2,698.00",
        takeProfit1: "2,724.00",
        takeProfit2: "2,738.50",
        riskReward: "1 : 3.2",
        comment:
          "Захват ликвидности под зоной опционного баланса D1 + реакция на блок заказов H1. При достижении TP1 фиксируем 50% объема и переводим сделку в БУ.",
        status: "TP1 ДОСТИГНУТ (+145 пунктов) • Сделка в безубытке",
      },
    },
  },

  // Блок 5: Обзор рынка (Видео-хаб с YouTube) — 4 свежих видео по умолчанию + автообновление по RSS
  marketReviews: {
    badge: "YOUTUBE ВИДЕО-ХАБ • АВТООБНОВЛЕНИЕ",
    title: "Обзор рынка и аналитика на YouTube",
    subtitle:
      "Свежие видеоролики подтягиваются автоматически с официального канала @forextraininglife. Нажмите на любой выпуск, чтобы открыть разбор на YouTube.",
    channelUrl: "https://www.youtube.com/@forextraininglife",
    initialVideos: [
      {
        id: "EjBm68Vs5yU",
        title: "Разбор рынка и торговых инструментов (#трейдинг) — ForexTraining Life",
        publishedAt: "2026-12-30T15:13:48+00:00",
        thumbnail: "https://i.ytimg.com/vi/EjBm68Vs5yU/hqdefault.jpg",
        url: "https://www.youtube.com/watch?v=EjBm68Vs5yU",
        views: "197",
        badge: "ОБЗОР РЫНКА",
      },
      {
        id: "zp3I9Ni66VA",
        title: "#инвестиции #трейдинг",
        publishedAt: "2026-12-29T11:34:05+00:00",
        thumbnail: "https://i.ytimg.com/vi/zp3I9Ni66VA/hqdefault.jpg",
        url: "https://www.youtube.com/watch?v=zp3I9Ni66VA",
        views: "152",
        badge: "АНАЛИТИКА РЫНКА",
      },
      {
        id: "vW2ArsFfVO0",
        title:
          "Обзор рынка с 28.12.2026-31.12.2026.Обзор основных инструментов рынка.Опционы + техническая картина!",
        publishedAt: "2026-12-28T22:47:46+00:00",
        thumbnail: "https://i.ytimg.com/vi/vW2ArsFfVO0/hqdefault.jpg",
        url: "https://www.youtube.com/watch?v=vW2ArsFfVO0",
        views: "216",
        badge: "ЕЖЕНЕДЕЛЬНЫЙ ОБЗОР",
      },
      {
        id: "KTVLO77ZBJo",
        title: "Золото XAU/USD (#трейдинг#xauusd) — Техническая картина и торговый план",
        publishedAt: "2026-12-28T12:49:53+00:00",
        thumbnail: "https://i.ytimg.com/vi/KTVLO77ZBJo/hqdefault.jpg",
        url: "https://www.youtube.com/watch?v=KTVLO77ZBJo",
        views: "26",
        badge: "XAU/USD GOLD",
      },
    ] as YouTubeVideoItem[],
  },

  // Блок 6: Форматы участия (скрыт при features.showPricing = false)
  pricing: {
    badge: "ФОРМАТЫ УЧАСТИЯ",
    title: "Выберите свой формат работы",
    subtitle: "От бесплатной открытой аналитики до полного индивидуального наставничества.",
    plans: [
      {
        name: "Бесплатный старт (Free)",
        tag: "ОТКРЫТЫЙ ДОСТУП",
        description: "Для знакомства с методологией, стилем анализа и еженедельными обзорами рынка.",
        features: [
          "Доступ к открытому Telegram-каналу @InfoForexTrainingLife",
          "Базовые торговые прогнозы и рыночные заметки",
          "Еженедельные видеообзоры на YouTube-канале",
        ],
        ctaLabel: "Подписаться бесплатно",
        ctaHref: "https://t.me/InfoForexTrainingLife",
        highlighted: false,
      },
      {
        name: "Клуб Сигналов и Аналитики",
        tag: "VIP TELEGRAM",
        description: "Закрытый канал с ежедневными точками входа по Forex, XAU/USD и Криптовалютам.",
        features: [
          "Ежедневные торговые сигналы (Entry, Stop-Loss, Take-Profit)",
          "Подробные разборы сделок и опционных уровней",
          "Оперативные корректировки и сопровождение в реальном времени",
        ],
        ctaLabel: "Вступить в VIP-клуб",
        ctaHref: "https://t.me/InfoForexTrainingLife",
        highlighted: true,
      },
      {
        name: "Полное Обучение + Наставничество",
        tag: "PRO ОБУЧЕНИЕ",
        description: "Полная передача торговой системы с личной проверкой домашних заданий.",
        features: [
          "Полный доступ ко всем видеоурокам и методическим материалам",
          "Закрытый чат учеников и живые Q&A сессии с разбором графиков",
          "Доступ к VIP-каналу с сигналами на время обучения",
        ],
        ctaLabel: "Записаться на обучение",
        ctaHref: "https://t.me/InfoForexTrainingLife",
        highlighted: false,
      },
    ],
  },

  // Блок 7: Дисклеймер и подвал
  footer: {
    copyright: `© ${new Date().getFullYear()} ForexTraining Life. Все права защищены.`,
    riskDisclaimer:
      "Предупреждение о рисках: Торговля на финансовых рынках (Forex, контракты на разницу цен CFD, металлы XAU/USD и криптовалюты) сопряжена с высоким уровнем риска и может подходить не всем инвесторам. Высокое кредитное плечо может работать как в вашу пользу, так и против вас. Все материалы, видеообзоры, прогнозы и сигналы, представленные на сайте ForexTraining Life, в Telegram-канале @InfoForexTrainingLife и на YouTube-канале @forextraininglife, носят исключительно информационный, аналитический и образовательный характер и не являются индивидуальной инвестиционной рекомендацией.",
  },
};
