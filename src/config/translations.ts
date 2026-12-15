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
      badge: "О НАС • ИСТОРИЯ И МЕТОДОЛОГИЯ",
      title: "История Павла: путь к системному трейдингу с 2008 года",
      subtitle:
        "От аудиторий экономического факультета и первых рыночных испытаний — к выверенной торговой системе, авторскому индикатору и круглосуточному копитрейдингу.",
      methodTag: "ТОРГОВАЯ МЕТОДОЛОГИЯ",
      authorName: "Павел — основатель ForexTraining Life",
      authorRole: "Трейдер-практик • Экономист • Создатель индикатора и алгоритма",
      pillars: [
        {
          title: "Обучение — полный курс для новичков",
          desc: "Пошаговая программа по трейдингу с нуля: от психологии, структуры рынка и риск-менеджмента до стабильного заработка на Форекс.",
        },
        {
          title: "Авторский индикатор (6+ лет в рынке)",
          desc: "Собственная разработка, которая торгует уже более шести лет и сохраняет положительную статистику при любых изменениях рынка.",
        },
        {
          title: "Автоматический алгоритм и Копи-трейдинг",
          desc: "Робот-советник на базе индикатора (H4 / H1): открывает интрадей и среднесрок, тралит стоп-лосс, ставит в безубыток и работает под любой депозит 24/7.",
        },
      ],
      storyParagraphs: [
        "Меня зовут Павел. Я учился на экономическом факультете Российского государственного университета, и с 2008 года мой искренний интерес к экономике и международным экономическим отношениям шаг за шагом привёл меня на рынок Форекс.",
        "Этот путь не был безоблачным. Как и у многих, поначалу не всё получалось: сказывались проблемы с психологией, сомнения и поспешные решения, из-за которых первые депозиты уходили в минус. Но упорная работа над собой, глубокое изучение рыночной механики и внутренняя дисциплина превратили хаос графиков в чёткую, предсказуемую систему, при которой я научился стабильно зарабатывать и передавать этот опыт другим.",
        "Свои знания я воплотил в конкретных продуктах: создал полный курс обучения, который идеально подходит для новичков, а также собственный индикатор, работающий уже более шести лет с положительной статистикой вопреки любым рыночным переменам. С помощью современных технологий на основе этого индикатора мы разработали автоматический алгоритм: робот-советник самостоятельно открывает и закрывает продуманные сделки интрадей и среднесрок на таймфреймах H4 и H1, подтягивает стоп-лосс, переводит позиции в безубыток, подстраивается под любой депозит и приносит прибыль круглые сутки через копитрейдинг.",
      ],
      counters: [
        { value: "17+", label: "Лет пути с 2008 года", accent: "gold" },
        { value: "6+ лет", label: "Статистика индикатора", accent: "green" },
        { value: "H4 & H1", label: "Интрадей и среднесрок", accent: "green" },
        { value: "24/7", label: "Робот и Копи-трейдинг", accent: "gold" },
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
        tag: "КОПИ-ТРЕЙДИНГ • РОБОТ-СОВЕТНИК",
        title: "Автоматический алгоритм и Копи-трейдинг 24/7",
        subtitle:
          "С помощью современных технологий мы создали автоматический алгоритм на базе нашего авторского индикатора (6+ лет в рынке), который самостоятельно открывает и закрывает сделки и приносит прибыль круглые сутки.",
        story:
          "Наш робот-советник работает на проверенных таймфреймах H4 и H1, открывая продуманные сделки как внутри дня (интрадей), так и в среднесрок. Алгоритм сам подтягивает стоп-лосс, переводит открытую позицию в безубыток и гибко подстраивается под любой размер депозита — для комфортного и системного копитрейдинга.",
        points: [
          {
            title: "На базе индикатора 6+ лет",
            desc: "Сигналы формируются авторским индикатором с более чем шестилетней положительной статистикой при любых изменениях рынка.",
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
            desc: "Советник подстраивается под объём любого депозита и ведёт торговлю круглые сутки в формате копитрейдинга.",
          },
        ],
        ctaLabel: "Подключиться к копитрейдингу",
        disclaimer:
          "Торговля на финансовых рынках сопряжена с рисками. Подробности подключения и актуальную статистику алгоритма уточняйте в официальном Telegram-канале.",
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
      badge: "ABOUT US • STORY & METHODOLOGY",
      title: "Pavel's Story: A Path to Systematic Trading Since 2008",
      subtitle:
        "From university economics lecture halls and early market setbacks to a disciplined trading system, a 6+ year indicator, and 24/7 algorithmic copy trading.",
      methodTag: "TRADING METHODOLOGY",
      authorName: "Pavel — Founder of ForexTraining Life",
      authorRole: "Practicing Trader • Economist • Creator of Indicator & Algorithm",
      pillars: [
        {
          title: "Complete Trading Course (Beginner-Friendly)",
          desc: "A full step-by-step program designed for beginners: from trading psychology and market structure to earning consistently on Forex.",
        },
        {
          title: "Proprietary Indicator (6+ Years Live)",
          desc: "An original indicator trading for over six years with positive long-term performance across changing market regimes.",
        },
        {
          title: "Automated Algorithm & Copy Trading (H4 / H1)",
          desc: "Built on our indicator: executes intraday & swing trades, trails Stop-Loss, sets breakeven, and adapts to any deposit 24/7.",
        },
      ],
      storyParagraphs: [
        "My name is Pavel. I studied at the Faculty of Economics of Russian State University, and since 2008 a lifelong passion for economics and international economic relations led me naturally into the Forex market and active trading.",
        "The journey was never effortless. Early on, not everything worked out: psychological hurdles and emotional trades caused my first deposits to end in drawdown. Yet persistent self-discipline, relentless study, and deep psychological work transformed those setbacks into a structured system where I learned to trade profitably and teach others to earn on Forex.",
        "Out of that experience came concrete tools: a complete trading course tailored for beginners, and my own indicator that has been trading for over six years with positive statistics despite shifting market cycles. Using modern technology, we also built an automated algorithm on top of this indicator — a trading advisor that opens and closes thoughtful intraday and swing trades on H4 and H1 timeframes, trails Stop-Loss, moves Stop-Loss to breakeven, adapts to any deposit size, and works 24/7 via Copy Trading.",
      ],
      counters: [
        { value: "17+", label: "Years Since 2008", accent: "gold" },
        { value: "6+ yrs", label: "Indicator Track Record", accent: "green" },
        { value: "H4 & H1", label: "Intraday & Swing", accent: "green" },
        { value: "24/7", label: "Robot & Copy Trading", accent: "gold" },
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
        tag: "COPY TRADING • TRADING ROBOT",
        title: "Automated Indicator Algorithm & 24/7 Copy Trading",
        subtitle:
          "Powered by modern technology and our proprietary indicator (6+ years live), our automated trading advisor opens and closes calculated positions around the clock.",
        story:
          "Operating on H4 and H1 timeframes, the algorithm executes disciplined intraday and swing setups. It automatically trails Stop-Loss, moves positions to breakeven, and scales smoothly to any deposit size — letting you participate seamlessly through 24/7 Copy Trading.",
        points: [
          {
            title: "6+ Year Indicator Core",
            desc: "Driven by our proprietary indicator with over six years of positive performance across shifting markets.",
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
        ctaLabel: "Join Copy Trading via Telegram",
        disclaimer:
          "Trading involves financial risk; past performance does not guarantee future results. Contact us in Telegram for connection details.",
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
      badge: "HAKKIMIZDA • HİKAYE VE METODOLOJİ",
      title: "Pavel'in Hikayesi: 2008'den Bugüne Sistematik Trading",
      subtitle:
        "Ekonomi fakültesi sıralarından ve ilk piyasa zorluklarından disiplinli bir işlem sistemine, 6+ yıllık özgün indikatöre ve 7/24 kopya işlem algoritmasına.",
      methodTag: "İŞLEM METODOLOJİSİ",
      authorName: "Pavel — ForexTraining Life Kurucusu",
      authorRole: "Aktif Trader • Ekonomist • İndikatör ve Algoritma Geliştiricisi",
      pillars: [
        {
          title: "Yeni Başlayanlar İçin Tam Eğitim Kursu",
          desc: "Sıfırdan Forex öğrenmek isteyenler için psikoloji, piyasa yapısı ve risk yönetimini kapsayan kapsamlı eğitim programı.",
        },
        {
          title: "Özgün İndikatör (6+ Yıllık Geçmiş)",
          desc: "Altı yılı aşkın süredir işlem yapan ve değişen piyasa koşullarına rağmen pozitif istatistiğini koruyan özel geliştirme.",
        },
        {
          title: "Otomatik Algoritma ve Kopya İşlem (H4 / H1)",
          desc: "İndikatör tabanlı robot danışman: gün içi ve orta vadeli işlemler açar, Stop-Loss takip eder, başabaşa çeker ve her bakiyeye uyum sağlar.",
        },
      ],
      storyParagraphs: [
        "Adım Pavel. Rusya Devlet Üniversitesi Ekonomi Fakültesi'nde eğitim aldım. 2008 yılından bu yana ekonomiye ve uluslararası ekonomik ilişkilere duyduğum derin ilgi beni Forex piyasasına ve aktif ticarete yönlendirdi.",
        "Başlangıçta her şey kolay değildi: psikolojik baskılar ve duygusal kararlar nedeniyle ilk depozitolarım eksiye düştü. Ancak kendim üzerinde yoğun çalışarak, piyasayı derinlemesine öğrenerek ve psikolojik disiplin kazanarak Forex'te istikrarlı kazanç sağlayan ve başkalarına da öğretebileceğim bir sistem kurdum.",
        "Bu birikimle yeni başlayanlar için uygun tam kapsamlı bir eğitim kursu ve 6 yılı aşkın süredir değişen piyasalara rağmen pozitif sonuç veren kendi indikatörümü oluşturdum. Modern teknolojilerle bu indikatör üzerine H4 ve H1 zaman dilimlerinde çalışan, gün içi ve orta vadeli bilinçli işlemler açıp kapatan, Stop-Loss'u takip edip başabaşa çeken, her depozitoya uyum sağlayarak 7/24 kopya işlem sunan otomatik bir robot danışman geliştirdik.",
      ],
      counters: [
        { value: "17+", label: "2008'den Beri Tecrübe", accent: "gold" },
        { value: "6+ yıl", label: "İndikatör İstatistiği", accent: "green" },
        { value: "H4 & H1", label: "Gün İçi ve Orta Vade", accent: "green" },
        { value: "24/7", label: "Robot ve Kopya İşlem", accent: "gold" },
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
        tag: "KOPYA İŞLEM • ROBOT DANIŞMAN",
        title: "Otomatik İndikatör Algoritması ve 7/24 Kopya İşlem",
        subtitle:
          "Modern teknolojilerle 6+ yıllık özgün indikatörümüz üzerine kurduğumuz otomatik algoritma, gün boyu bilinçli işlemler açıp kapatarak kopya işlem üzerinden kazanç sağlar.",
        story:
          "Robot danışmanımız H4 ve H1 zaman dilimlerinde çalışarak hem gün içi (intraday) hem de orta vadeli işlemler gerçekleştirir. Stop-Loss seviyesini otomatik takip eder, pozisyonu başabaş noktasına çeker ve her büyüklükteki depozitoya uyum sağlayarak 7/24 çalışır.",
        points: [
          {
            title: "6+ Yıllık İndikatör Temeli",
            desc: "Piyasadaki değişimlere rağmen altı yılı aşkın süredir pozitif istatistiğe sahip özgün indikatöre dayanır.",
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
        ctaLabel: "Telegram'dan Kopya İşleme Katıl",
        disclaimer:
          "Finansal piyasalarda işlem yapmak risk içerir; geçmiş sonuçlar gelecekteki getiriyi garanti etmez. Detaylar için Telegram'dan yazabilirsiniz.",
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
      badge: "SOBRE NOSOTROS • HISTORIA Y METODOLOGÍA",
      title: "La historia de Pavel: camino al trading sistemático desde 2008",
      subtitle:
        "Desde la facultad de economía y los primeros tropiezos en el mercado hasta un sistema rentable, un indicador con más de 6 años de recorrido y copy trading 24/7.",
      methodTag: "METODOLOGÍA DE TRADING",
      authorName: "Pavel — Fundador de ForexTraining Life",
      authorRole: "Trader profesional • Economista • Creador del indicador y algoritmo",
      pillars: [
        {
          title: "Curso completo de trading (para principiantes)",
          desc: "Programa integral desde cero: psicología, estructura de mercado y control de riesgo para aprender a ganar en Forex.",
        },
        {
          title: "Indicador propio (6+ años en vivo)",
          desc: "Desarrollo propio operando más de seis años con estadística positiva pese a los cambios del mercado.",
        },
        {
          title: "Algoritmo automático y Copy Trading (H4 / H1)",
          desc: "Robot asesor basado en el indicador: opera intradía y swing, ajusta Stop-Loss, mueve a breakeven y se adapta a cualquier depósito 24/7.",
        },
      ],
      storyParagraphs: [
        "Me llamo Pavel. Estudié en la Facultad de Economía de la Universidad Estatal de Rusia y desde 2008 mi pasión por la economía y las relaciones económicas internacionales me llevó al mercado Forex y al trading.",
        "El comienzo no fue fácil: tuve problemas psicológicos y tropiezos en la operativa, y los primeros depósitos terminaron en negativo. Pero el trabajo constante sobre mí mismo, el estudio profundo y la disciplina mental construyeron un sistema sólido con el que aprendí a ganar y a enseñar a otros a generar resultados en Forex.",
        "Fruto de esa experiencia creé productos reales: un curso completo de trading ideal para principiantes y mi propio indicador, que lleva más de seis años operando con estadística positiva. Además, con tecnología moderna desarrollamos un algoritmo automático basado en ese indicador: un robot asesor que abre y cierra operaciones meditadas en intradía y swing en marcos H4 y H1, ajusta el Stop-Loss, protege a breakeven, se adapta a cualquier depósito y opera 24/7 mediante Copy Trading.",
      ],
      counters: [
        { value: "17+", label: "Años desde 2008", accent: "gold" },
        { value: "6+ años", label: "Historial del indicador", accent: "green" },
        { value: "H4 & H1", label: "Intradía y Swing", accent: "green" },
        { value: "24/7", label: "Robot y Copy Trading", accent: "gold" },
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
        tag: "COPY TRADING • ROBOT ASESOR",
        title: "Algoritmo Automático y Copy Trading 24/7",
        subtitle:
          "Con tecnología moderna creamos un algoritmo automático basado en nuestro indicador (6+ años en el mercado) que abre y cierra operaciones de forma autónoma las 24 horas.",
        story:
          "Nuestro robot asesor opera en los marcos temporales H4 y H1 ejecutando entradas meditadas tanto intradía como swing. Ajusta automáticamente el Stop-Loss, mueve la posición a breakeven y se adapta a cualquier tamaño de depósito mediante Copy Trading continuo.",
        points: [
          {
            title: "Base de indicador 6+ años",
            desc: "Impulsado por nuestro indicador propio con más de seis años de estadística positiva pese a los cambios del mercado.",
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
        ctaLabel: "Consultar conexión a Copy Trading",
        disclaimer:
          "Operar en mercados financieros implica riesgo; resultados pasados no garantizan rentabilidad futura. Consulta detalles por Telegram.",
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
