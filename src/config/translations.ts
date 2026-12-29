import type { Language } from "@/context/AppSettingsContext";

export interface MarketQuote {
  symbol: string;
  tvSymbol: string;
  label: string;
  category: "forex" | "crypto" | "stocks";
  price: string;
  change: string;
  isPositive: boolean;
  tvUrl: string;
  isGold?: boolean;
}

// 16 инструментов: 5 Forex/Gold + 5 Crypto + 6 US Stocks со ссылками на TradingView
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
  {
    symbol: "AAPL",
    tvSymbol: "NASDAQ:AAPL",
    label: "Apple Inc.",
    category: "stocks",
    price: "228.50",
    change: "+1.15%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NASDAQ:AAPL",
  },
  {
    symbol: "NVDA",
    tvSymbol: "NASDAQ:NVDA",
    label: "NVIDIA Corp.",
    category: "stocks",
    price: "138.90",
    change: "+2.40%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NASDAQ:NVDA",
  },
  {
    symbol: "IBM",
    tvSymbol: "NYSE:IBM",
    label: "IBM Corp.",
    category: "stocks",
    price: "224.30",
    change: "+0.65%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NYSE:IBM",
  },
  {
    symbol: "AMZN",
    tvSymbol: "NASDAQ:AMZN",
    label: "Amazon.com",
    category: "stocks",
    price: "212.40",
    change: "+1.08%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NASDAQ:AMZN",
  },
  {
    symbol: "AMD",
    tvSymbol: "NASDAQ:AMD",
    label: "AMD Inc.",
    category: "stocks",
    price: "142.10",
    change: "-0.42%",
    isPositive: false,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NASDAQ:AMD",
  },
  {
    symbol: "INTC",
    tvSymbol: "NASDAQ:INTC",
    label: "Intel Corp.",
    category: "stocks",
    price: "24.85",
    change: "+0.82%",
    isPositive: true,
    tvUrl: "https://www.tradingview.com/chart/?symbol=NASDAQ:INTC",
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
    products: string;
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
      tabStocks: string;
      calendarBtn: string;
      calculatorBtn: string;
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
      calendarModal: {
        badge: string;
        title: string;
        subtitle: string;
        refreshBtn: string;
        updatedPrefix: string;
        autoRefreshNote: string;
        filterAll: string;
        filterHigh: string;
        filterMedium: string;
        filterLow: string;
        closeBtn: string;
        legendNote: string;
        viewFeedTab: string;
        viewWidgetTab: string;
        colTime: string;
        colCurrency: string;
        colImpact: string;
        colEvent: string;
        colActual: string;
        colForecast: string;
        colPrevious: string;
        openNewsLabel: string;
        openSourceLabel: string;
        loadingText: string;
        emptyText: string;
      };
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
      privateChannelTitle: string;
      privateChannelNote: string;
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
      liveBtnLabel: string;
      disclaimer: string;
      liveModal: {
        badge: string;
        title: string;
        closeLabel: string;
        connectBtnLabel: string;
        widgetCardTitle: string;
        widgetSubtitle: string;
        verifiedTrackLabel: string;
        verifiedPrivLabel: string;
        refreshLabel: string;
        expandLabel: string;
        tabGain: string;
        tabProfit: string;
        tabSummary: string;
        autoSyncNote: string;
        kpiGain: string;
        kpiMonthly: string;
        kpiDrawdown: string;
        kpiTrades: string;
        winRateLabel: string;
        openPosLabel: string;
        updatedLabel: string;
        noTradesYet: string;
        waitingNote: string;
        loadErrorNote: string;
        colPair: string;
        colSide: string;
        colProfit: string;
        colDate: string;
        pairsLabel: string;
        highlights: string[];
        comingSoonTitle: string;
        comingSoonDesc: string;
      };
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
    openWindow: string;
    textSoonNote: string;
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
  productsModal: {
    badge: string;
    title: string;
    subtitle: string;
    closeLabel: string;
    studioCredit: string;
    indicator: {
      name: string;
      tag: string;
      storyParagraphs: string[];
      features: string[];
      ctaLabel: string;
    };
    bot: {
      name: string;
      tag: string;
      storyParagraphs: string[];
      features: string[];
      ctaLabel: string;
    };
    calculator: {
      name: string;
      tag: string;
      description: string;
      features: string[];
      ctaLabel: string;
      madeByNote: string;
    };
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
      products: "Наши продукты",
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
      welcomeLine: "Forex & Crypto Channel • Сообщество трейдеров • 17+ лет опыта учителя",
      animatedTitle: "ForexTraining Life",
      slogan: "Сообщество людей, неравнодушных к трейдингу",
      subtitle:
        "Канал и живое сообщество людей, которые сами торгуют, занимаются обучением, делятся аналитикой рыночной структуры и опционов, дают торговые сигналы и развивают копи-трейдинг с нашим индикатором (6+ лет).",
      ctaEducation: "Обучение",
      ctaSignals: "Торговые сигналы",
      ctaCopyTrading: "Копи-трейдинг",
      highlights: [
        { label: "Фокус рынка", value: "XAU/USD • Forex • Crypto" },
        { label: "Опыт учителя", value: "17+ лет реальной торговли. Индикатор 6+ лет" },
        { label: "Сообщество", value: "Обучение • Сигналы • Копи-трейдинг" },
      ],
      quotesPanel: {
        title: "Рыночные котировки",
        subtitle: "5 Forex • 5 Крипто • 6 Акций США • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Все (16)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        tabStocks: "Акции (6)",
        calendarBtn: "Календарь",
        calculatorBtn: "Калькулятор лота",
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
        calendarModal: {
          badge: "РЕАЛЬНОЕ ВРЕМЯ • ЭКОНОМИЧЕСКИЙ КАЛЕНДАРЬ",
          title: "Экономический календарь и новости рынка",
          subtitle: "Ключевые макроэкономические события в реальном времени — нажмите на любую новость, чтобы открыть подробности и источник.",
          refreshBtn: "Обновить",
          updatedPrefix: "Обновлено:",
          autoRefreshNote: "Автообновление каждые 5 мин",
          filterAll: "Все новости",
          filterHigh: "Высокая важность",
          filterMedium: "Средняя важность",
          filterLow: "Слабая важность",
          closeBtn: "Закрыть",
          legendNote: "3 быка — сильное влияние • 2 быка — среднее влияние • 1 бык — слабое влияние",
          viewFeedTab: "Новости и ссылки",
          viewWidgetTab: "TradingView Виджет",
          colTime: "Время",
          colCurrency: "Валюта",
          colImpact: "Важность",
          colEvent: "Событие / Новость",
          colActual: "Факт",
          colForecast: "Прогноз",
          colPrevious: "Пред.",
          openNewsLabel: "Новости",
          openSourceLabel: "Источник",
          loadingText: "Загрузка событий экономического календаря...",
          emptyText: "По выбранному фильтру пока нет событий на эту неделю.",
        },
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
      title: "История ForexTraining Life: от опыта учителя к торговой экосистеме",
      subtitle:
        "Путь, который начался в 2020 году с многолетнего опыта нашего учителя, объединил его учеников и вырос в современную экосистему обучения, аналитики и копи-трейдинга.",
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
        "История ForexTraining Life началась в далёком 2020 году, когда наш учитель, уже имеющий многолетний опыт, заложил основу будущего проекта, создав название, бренд и направление, которое впоследствии объединило вокруг себя единомышленников, заинтересованных в профессиональном развитии на финансовых рынках.",
        "Под его руководством мы прошли обучение трейдингу, получили практические знания, научились анализировать рынок, работать с рисками и понимать, насколько важны дисциплина, системный подход и постоянное развитие в торговле.",
        "Со временем среди учеников сформировалась команда единомышленников, которая решила продолжить начатое нашим учителем дело и вывести его на новый уровень. Так появилась идея создания сайта и комьюнити ForexTraining Life — единой торговой экосистемы, главная цель которой — помогать начинающим трейдерам осваивать рынок, делиться практическим опытом, получать поддержку и вместе двигаться к новым профессиональным достижениям.",
        "Важную роль в создании и развитии этого проекта сыграл наш учитель. Именно его знания, опыт и многолетняя работа стали фундаментом того, что мы сегодня развиваем и продолжаем совершенствовать.",
        "Одним из ключевых направлений нашей совместной работы стала помощь в развитии и автоматизации его торговой разработки — авторского индикатора, который используется на финансовых рынках уже более шести лет. За это время он прошёл через различные рыночные условия и стал основой нашей торговой методологии.",
        "На его базе был создан автоматизированный торговый алгоритм, работающий 24/7. Он анализирует рынок и сопровождает сделки на таймфреймах H1 и H4, охватывая интрадей- и среднесрочную торговлю.",
        "Алгоритм предусматривает комплексное управление открытыми позициями: подтягивание стоп-лоссов, перевод сделок в безубыток и другие инструменты сопровождения. Благодаря технологии копи-трейдинга торговые решения могут адаптироваться под размер депозита каждого участника.",
        "Сегодня ForexTraining Life — это не просто сайт или сообщество трейдеров. Это экосистема, созданная учениками на основе знаний и опыта своего учителя. Мы объединились, чтобы продолжить его дело, помогать новым поколениям трейдеров, делиться опытом и вместе развивать современные инструменты торговли.",
        "ForexTraining Life — это результат многолетнего практического опыта, наставничества и совместной работы. Это путь, который начался с одного учителя, объединил его учеников и продолжает развиваться вместе с каждым новым участником.",
      ],
      counters: [
        { value: "17+", label: "Лет опыта учителя", accent: "gold" },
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
          "Программа подходит как для новичков, делающих первые шаги на финансовых рынках, так и для опытных трейдеров, стремящихся систематизировать торговлю. Последовательный маршрут обучения выстроен от понимания рыночной структуры и опционных уровней до уверенного самостоятельного анализа и строгого управления рисками.",
        roadmapTitle: "Маршрут программы обучения",
        programTitle: "Модули программы:",
        modules: [
          "Анализ рыночной структуры и определение истинного тренда",
          "Опционные уровни CME",
          "Профессиональный риск-менеджмент и психология",
          "Фундаментальный анализ рынка и чтение экономического календаря",
          "Smart Money в техническом анализе",
          "Price Action: свечные и графические паттерны",
          "Уровни сопротивления и поддержки, динамические уровни сопротивления и поддержки",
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
        tag: "ОТКРЫТЫЙ ИНФО-КАНАЛ И ЗАКРЫТЫЙ VIP",
        title: "Торговые сигналы и прогнозы",
        description:
          "@InfoForexTrainingLife — это информационный канал открытого доступа с ежедневными направлениями основных инструментов внутри дня. Точные торговые сигналы, рекомендации и детальные разборы от наставника публикуются в нашем закрытом Telegram-канале.",
        features: [
          "Открытый инфо-канал: направления основных инструментов внутри дня и ключевые ориентиры",
          "Закрытый канал с наставником: точные торговые сигналы, рекомендации и детальный обзор рынка",
          "Чёткие координаты сделок в закрытом канале: Entry, Stop-Loss, Take-Profit и Trailing Stop",
          "Оперативное сопровождение позиций: перевод в безубыток и частичная фиксация прибыли",
        ],
        ctaLabel: "Перейти в Telegram @InfoForexTrainingLife",
        privateChannelTitle: "Закрытый канал с точными сигналами от наставника",
        privateChannelNote:
          "Для более детального обзора рынка и получения точных сигналов и рекомендаций от наставника предусмотрен закрытый Telegram-канал. Переходите в наш открытый инфо-канал @InfoForexTrainingLife — там вы найдёте ежедневные направления и условия подключения к закрытому каналу.",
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
        liveBtnLabel: "Торговля в реальном времени",
        disclaimer:
          "Торговля на финансовых рынках сопряжена с рисками. Подробности подключения к копи-трейдингу и статистику индикатора уточняйте в Telegram @kealem777.",
        liveModal: {
          badge: "LIVE MONITOR • 24/7 H1",
          title: "Торговля в реальном времени",
          closeLabel: "Закрыть",
          connectBtnLabel: "Подключиться в Telegram",
          widgetCardTitle: "VitaNex AItradeBot v5.05",
          widgetSubtitle:
            "Прямой мониторинг доходности, просадки, кривой эквити и закрытых сделок в реальном времени.",
          verifiedTrackLabel: "Прямой поток с терминала",
          verifiedPrivLabel: "Автообновление каждые 5 мин",
          refreshLabel: "Обновить",
          expandLabel: "Открыть мониторинг",
          tabGain: "Доходность %",
          tabProfit: "Прибыль $",
          tabSummary: "Сделки",
          autoSyncNote:
            "Данные выгружаются автоматически напрямую с торгового сервера каждые 5 минут.",
          kpiGain: "Доходность",
          kpiMonthly: "За месяц",
          kpiDrawdown: "Макс. просадка",
          kpiTrades: "Сделки",
          winRateLabel: "Винрейт",
          openPosLabel: "В работе",
          updatedLabel: "Обновлено",
          noTradesYet: "Ожидание закрытых сделок",
          waitingNote:
            "Монитор подключён и обновляется каждые 5 минут. Первые сделки появятся здесь сразу после закрытия.",
          loadErrorNote: "Не удалось загрузить поток статистики. Попробуйте обновить.",
          colPair: "Пара",
          colSide: "Тип",
          colProfit: "Результат",
          colDate: "Закрыта",
          pairsLabel: "Активные инструменты (10 пар • H1)",
          highlights: [
            "50% + БУ + Трал SL",
            "Take Profit 1:2",
            "Дневная защита +3% / пауза 12ч",
          ],
          comingSoonTitle: "Скоро появится официальная статистика",
          comingSoonDesc:
            "Здесь будет отображаться мониторинг торговли алгоритма в реальном времени.",
        },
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
        "Нажмите на любую вкладку ниже, чтобы открыть отдельное окно с материалами. Реальные отзывы из Highlights Instagram (кружочек «Отзывы») и оригинальные скриншоты сделок из Telegram уже опубликованы; видеоотзывы и развёрнутые истории учеников будут добавляться постепенно.",
      comingSoonTag: "СКОРО",
      publishedTag: "ОПУБЛИКОВАНО",
      clickToZoom: "Нажмите для увеличения",
      closePreview: "Закрыть",
      openWindow: "Открыть",
      textSoonNote: "Настоящие текстовые отзывы наших клиентов и учеников сейчас собираются и будут постепенно добавляться в это окно.",
      videoSoonNote: "Видеоотзывы участников сейчас монтируются и будут постепенно добавлены в эту вкладку.",
      storySoonNote: "Развёрнутые кейсы и истории пути наших учеников будут добавляться сюда по мере публикации.",
      cards: [
        {
          kind: "text",
          tag: "ТЕКСТОВЫЕ ОТЗЫВЫ",
          title: "Текстовые отклики участников",
          desc: "Подлинные отзывы учеников, выпускников и подписчиков из Instagram (@eminalischev).",
          meta: "9 отзывов • Instagram",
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
    productsModal: {
      badge: "НАШИ ПРОДУКТЫ • ЭКОСИСТЕМА FTL",
      title: "Торговые продукты ForexTraining Life",
      subtitle:
        "Авторские разработки сообщества для ручной торговли, автоматического копи-трейдинга и точного расчёта рисков.",
      closeLabel: "Закрыть",
      studioCredit: "Разработка VitaNeX Digital Studio",
      indicator: {
        name: "ForexTraining Life Indicator",
        tag: "6+ ЛЕТ В ПЛЮС • РУЧНОЕ УПРАВЛЕНИЕ",
        storyParagraphs: [
          "ForexTraining Life Indicator — флагманская авторская разработка, в которой объединены самые прибыльные, надёжные и проверенные временем торговые стратегии нашего учителя и команды трейдеров. Каждый алгоритм фильтрации оттачивался на живых котировках, чтобы отсекать рыночный шум и выделять действительно сильные сценарии.",
          "Индикатор стабильно работает на финансовых рынках уже более 6 лет, сохраняя положительную статистику в разных рыночных фазах. Он формирует чёткие сигналы на вход и ключевые зоны реакции, но вся торговля строится исключительно на ручном управлении — трейдер сам принимает решение о сделке и сохраняет 100% контроль над капиталом и рисками.",
        ],
        features: [
          "Объединяет самые прибыльные и надёжные стратегии сообщества",
          "Более 6 лет практической работы в плюс на живом рынке",
          "Только ручное управление и полный контроль сделок трейдером",
          "Чёткие сигналы для Forex, XAU/USD и криптовалют",
        ],
        ctaLabel: "Узнать об индикаторе (@EminForexTrainingLife)",
      },
      bot: {
        name: "VitaNext AI TradeBot",
        tag: "24/7 АВТОМАТИЗАЦИЯ • КОПИ-ТРЕЙДИНГ",
        storyParagraphs: [
          "VitaNext AI TradeBot — интеллектуальный робот-советник, созданный на базе ForexTraining Life Indicator для полной автоматизации торгового процесса. Алгоритм точно исполняет сигналы индикатора без эмоций, задержек и человеческого фактора.",
          "Советник самостоятельно открывает сделки по сигналам индикатора, сразу выставляет Stop-Loss и Take-Profit, торгует в рынке круглосуточно 24/7, аккуратно подтягивает Stop-Loss в безубыток по мере движения цены и фиксирует прибыль по Take-Profit. Робот лежит в основе нашей технологии копи-трейдинга, подстраивается под любой депозит и отлично подходит даже для новичков.",
        ],
        features: [
          "Создан на базе ForexTraining Life Indicator — полная автоматизация",
          "Открывает сделки по сигналам, сразу ставит Stop-Loss и Take-Profit",
          "Торгует 24/7, переводит стоп-лосс в безубыток и закрывает по TP",
          "Используется в копи-трейдинге и подходит для новичков",
        ],
        ctaLabel: "Подключить копи-трейдинг (@kealem777)",
      },
      calculator: {
        name: "TradeSize — Калькулятор лота",
        tag: "БЕСПЛАТНЫЙ ИНСТРУМЕНТ • ВЕБ-ПРИЛОЖЕНИЕ",
        description:
          "Фирменный калькулятор расчёта рабочего лота и риска на сделку для Forex, золота XAU/USD и криптовалют. Помогает мгновенно подобрать точный объём позиции под ваш депозит и Stop-Loss. Нажмите на карточку, чтобы открыть калькулятор.",
        features: [
          "Мгновенный расчёт точного объёма позиции (лота)",
          "Строгий контроль процента риска от депозита",
          "Удобная работа с телефона и компьютера",
        ],
        ctaLabel: "Открыть калькулятор TradeSize",
        madeByNote: "Разработка VitaNeX Digital Studio специально для ForexTraining Life",
      },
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
      products: "Our Products",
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
      welcomeLine: "Forex & Crypto Channel • Trading Community • 17+ Years Mentor Experience",
      animatedTitle: "ForexTraining Life",
      slogan: "A community of people who truly care about trading",
      subtitle:
        "A dedicated channel and community of traders who trade actively, teach others, share market structure and options analytics, provide trading signals, and run 24/7 copy trading.",
      ctaEducation: "Education",
      ctaSignals: "Trading Signals",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Market Focus", value: "XAU/USD • Forex • Crypto" },
        { label: "Mentor's Experience", value: "17+ yrs live trading. Indicator 6+ yrs" },
        { label: "Community", value: "Education • Signals • Copy Trading" },
      ],
      quotesPanel: {
        title: "Market Quotes",
        subtitle: "5 Forex • 5 Crypto • 6 US Stocks • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "All (16)",
        tabForex: "Forex (5)",
        tabCrypto: "Crypto (5)",
        tabStocks: "Stocks (6)",
        calendarBtn: "Calendar",
        calculatorBtn: "Lot Calculator",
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
        calendarModal: {
          badge: "REAL-TIME • ECONOMIC CALENDAR",
          title: "Economic Calendar & Market Events",
          subtitle: "Live macroeconomic releases and volatility triggers — click any event to open details and news coverage.",
          refreshBtn: "Refresh",
          updatedPrefix: "Updated:",
          autoRefreshNote: "Auto-refresh every 5 min",
          filterAll: "All Events",
          filterHigh: "High Impact",
          filterMedium: "Medium Impact",
          filterLow: "Low Impact",
          closeBtn: "Close",
          legendNote: "3 Bulls — high impact • 2 Bulls — medium impact • 1 Bull — low impact",
          viewFeedTab: "Events & Links",
          viewWidgetTab: "TradingView Widget",
          colTime: "Time",
          colCurrency: "Currency",
          colImpact: "Impact",
          colEvent: "Event / News",
          colActual: "Actual",
          colForecast: "Forecast",
          colPrevious: "Prev.",
          openNewsLabel: "News",
          openSourceLabel: "Source",
          loadingText: "Loading live economic calendar events...",
          emptyText: "No scheduled events match this filter.",
        },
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
      title: "The Story of ForexTraining Life: From Mentor's Experience to a Trading Ecosystem",
      subtitle:
        "A journey that began in 2020 from our mentor's years of experience, united his students, and evolved into a modern ecosystem for trading education, analytics, and copy trading.",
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
        "The history of ForexTraining Life began back in 2020, when our mentor—already possessing many years of market experience—laid the foundation of the future project by creating its name, brand, and direction, which eventually united like-minded people committed to professional growth in the financial markets.",
        "Under his guidance, we completed trading training, gained practical knowledge, learned to analyze the market and manage risk, and came to understand how vital discipline, a systematic approach, and continuous development are in trading.",
        "Over time, a dedicated team of like-minded traders formed among his students, determined to continue the work our mentor started and take it to the next level. That is how the idea for the ForexTraining Life website and community was born — a unified trading ecosystem whose core mission is to help beginner traders master the markets, share practical experience, receive support, and move forward together toward new professional achievements.",
        "Our mentor played a pivotal role in creating and shaping this project. His knowledge, hands-on experience, and many years of work became the foundation for everything we continue to build and refine today.",
        "One of the key pillars of our joint efforts became supporting the development and automation of his proprietary trading tool — an original indicator that has been used in the financial markets for over six years. Over that time, it has navigated diverse market regimes and become the cornerstone of our trading methodology.",
        "On its foundation, we built an automated trading algorithm operating 24/7. It analyzes the market and manages trades on the H1 and H4 timeframes, covering both intraday and swing trading.",
        "The algorithm provides comprehensive management of open positions: trailing stop-losses, moving trades to breakeven, and other position-management controls. Through copy-trading technology, trading decisions can adapt smoothly to the deposit size of every participant.",
        "Today, ForexTraining Life is more than just a website or a trading community. It is an ecosystem built by students on the knowledge and experience of their mentor. We united to carry his work forward, support new generations of traders, share real experience, and jointly develop modern trading tools.",
        "ForexTraining Life is the result of years of practical experience, mentorship, and teamwork. It is a journey that began with one mentor, united his students, and continues to grow together with every new member.",
      ],
      counters: [
        { value: "17+", label: "Years of Mentor Experience", accent: "gold" },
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
          "This program is designed both for beginners taking their first steps in trading and for experienced professionals looking to sharpen and systematize their edge. The structured curriculum takes you from market structure and CME options levels to confident independent analysis and strict risk management.",
        roadmapTitle: "Learning Curriculum Roadmap",
        programTitle: "Program Modules:",
        modules: [
          "Market structure analysis and true trend identification",
          "CME options levels",
          "Professional risk management and trading psychology",
          "Fundamental market analysis and reading the economic calendar",
          "Smart Money concepts in technical analysis",
          "Price Action: candlestick and chart patterns",
          "Support and resistance levels, dynamic support and resistance",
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
        tag: "OPEN INFO CHANNEL & PRIVATE SIGNALS",
        title: "Trading Signals & Forecasts",
        description:
          "@InfoForexTrainingLife is our open-access info channel sharing daily intraday market directions across major instruments. Exact trading signals, recommendations, and detailed mentor breakdowns are published in our private Telegram channel.",
        features: [
          "Open info channel: daily intraday directions and key market levels across major instruments",
          "Private mentor channel: exact trading signals, recommendations, and in-depth market reviews",
          "Structured trade levels in the private channel: Entry, Stop-Loss, Take-Profit, and Trailing Stop",
          "Active trade management: breakeven shifts and partial profit taking",
        ],
        ctaLabel: "Join Telegram @InfoForexTrainingLife",
        privateChannelTitle: "Private Channel with Exact Mentor Signals",
        privateChannelNote:
          "For a more detailed market review and exact trading signals and recommendations from our mentor, we run a private Telegram channel. Join our open info channel @InfoForexTrainingLife first — we guide members into the private channel from there.",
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
        liveBtnLabel: "Live Trading Stats",
        disclaimer:
          "Trading involves financial risk; past performance does not guarantee future results. Contact us on Telegram @kealem777 for copy-trading connection details.",
        liveModal: {
          badge: "LIVE MONITOR • 24/7 H1",
          title: "Live Trading Stats",
          closeLabel: "Close",
          connectBtnLabel: "Connect via Telegram",
          widgetCardTitle: "VitaNex AItradeBot v5.05",
          widgetSubtitle:
            "Direct real-time monitoring of gain, drawdown, equity curve, and closed trades.",
          verifiedTrackLabel: "Direct Terminal Feed",
          verifiedPrivLabel: "Auto-Sync Every 5 Min",
          refreshLabel: "Refresh",
          expandLabel: "Open Live Monitor",
          tabGain: "Gain %",
          tabProfit: "Profit $",
          tabSummary: "Trades",
          autoSyncNote:
            "Data streams automatically directly from the trading server every 5 minutes.",
          kpiGain: "Total Gain",
          kpiMonthly: "Monthly",
          kpiDrawdown: "Max Drawdown",
          kpiTrades: "Trades",
          winRateLabel: "Winrate",
          openPosLabel: "Open",
          updatedLabel: "Updated",
          noTradesYet: "Waiting for closed trades",
          waitingNote:
            "Monitor is live and syncing every 5 minutes. Closed trades will appear here automatically.",
          loadErrorNote: "Could not load live stats feed. Please try refreshing.",
          colPair: "Pair",
          colSide: "Side",
          colProfit: "Result",
          colDate: "Closed",
          pairsLabel: "Active Instruments (10 Pairs • H1)",
          highlights: [
            "50% + BE + Trailing SL",
            "Take Profit 1:2",
            "Daily +3% Guard / 12h Pause",
          ],
          comingSoonTitle: "Official Statistics Coming Soon",
          comingSoonDesc:
            "Real-time trading performance of the algorithm will appear here soon.",
        },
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
        "Click any tab below to open a dedicated window with its content. Real feedback from Instagram Highlights and original Telegram trade screenshots are now published; video testimonials and full student stories are being added gradually.",
      comingSoonTag: "SOON",
      publishedTag: "VERIFIED",
      clickToZoom: "Click to enlarge",
      closePreview: "Close",
      openWindow: "Open",
      textSoonNote: "Genuine written reviews from our real clients and students are being collected and will be added here gradually.",
      videoSoonNote: "Video testimonials from our community members are currently being prepared and will appear here soon.",
      storySoonNote: "Detailed trader progress stories will be added here gradually as they are published.",
      cards: [
        {
          kind: "text",
          tag: "TEXT REVIEWS",
          title: "Written Trader Feedback",
          desc: "Authentic reviews from course students, graduates, and subscribers shared on Instagram (@eminalischev).",
          meta: "9 reviews • Instagram",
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
    productsModal: {
      badge: "OUR PRODUCTS • FTL ECOSYSTEM",
      title: "ForexTraining Life Trading Products",
      subtitle:
        "Proprietary community-built solutions for manual discretionary trading, automated 24/7 copy trading, and precise risk calculation.",
      closeLabel: "Close",
      studioCredit: "Developed by VitaNeX Digital Studio",
      indicator: {
        name: "ForexTraining Life Indicator",
        tag: "6+ YEARS LIVE • MANUAL CONTROL",
        storyParagraphs: [
          "ForexTraining Life Indicator is our flagship proprietary tool uniting the most profitable, reliable, and time-tested trading strategies developed by our mentor and core trading team. Every filtering condition was refined on live market data to cut out noise and highlight high-conviction setups.",
          "The indicator has operated live across financial markets for over 6 years, maintaining positive performance across shifting market regimes. While it delivers clear entry signals and key reaction zones, execution remains 100% manual — the trader stays in complete control of every order, capital allocation, and risk.",
        ],
        features: [
          "Combines the community's most profitable and reliable strategies",
          "Over 6 years of profitable live-market track record",
          "Pure manual execution with full trader control over every trade",
          "Clear signals tailored for Forex, Gold XAU/USD, and Crypto",
        ],
        ctaLabel: "Ask About the Indicator (@EminForexTrainingLife)",
      },
      bot: {
        name: "VitaNext AI TradeBot",
        tag: "24/7 AUTOMATION • COPY TRADING",
        storyParagraphs: [
          "VitaNext AI TradeBot is an intelligent trading advisor built directly on top of ForexTraining Life Indicator to fully automate the trading workflow. The algorithm executes indicator signals with precision — free from emotions, delays, or hesitation.",
          "The bot automatically opens trades based on indicator signals, immediately places Stop-Loss and Take-Profit orders, trades 24/7 in the market, smoothly trails Stop-Loss to breakeven as price develops, and locks in gains at Take-Profit. Powering our copy-trading infrastructure, it scales to any deposit size and is well suited even for beginners.",
        ],
        features: [
          "Built on ForexTraining Life Indicator — end-to-end trade automation",
          "Opens trades from signals with instant Stop-Loss & Take-Profit",
          "Trades 24/7, shifts Stop-Loss to breakeven, and closes at TP",
          "Powers our copy-trading technology and fits beginners smoothly",
        ],
        ctaLabel: "Connect Copy Trading (@kealem777)",
      },
      calculator: {
        name: "TradeSize — Lot Calculator",
        tag: "FREE TOOL • WEB APPLICATION",
        description:
          "Our dedicated position-size and risk calculator for Forex pairs, Gold XAU/USD, and Crypto. Instantly computes your exact trading lot based on account balance and Stop-Loss distance. Click anywhere on this card to launch the calculator.",
        features: [
          "Instant calculation of exact position size (lots)",
          "Strict control over risk percentage per trade",
          "Responsive layout optimized for mobile and desktop",
        ],
        ctaLabel: "Open TradeSize Calculator",
        madeByNote: "Developed by VitaNeX Digital Studio exclusively for ForexTraining Life",
      },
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
      products: "Ürünlerimiz",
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
      welcomeLine: "Forex & Crypto Channel • Trader Topluluğu • 17+ Yıl Öğretmen Tecrübesi",
      animatedTitle: "ForexTraining Life",
      slogan: "Trading'e gönül veren insanların buluştuğu topluluk",
      subtitle:
        "Aktif işlem yapan, eğitim veren, piyasa yapısı ve opsiyon analizleri ile günlük sinyaller paylaşan ve 6+ yıllık indikatörle 7/24 kopya işlem sunan trader topluluğu.",
      ctaEducation: "Eğitim",
      ctaSignals: "İşlem Sinyalleri",
      ctaCopyTrading: "Kopya İşlem",
      highlights: [
        { label: "Piyasa Odağı", value: "XAU/USD • Forex • Kripto" },
        { label: "Öğretmen Tecrübesi", value: "17+ yıl gerçek işlem. İndikatör 6+ yıl" },
        { label: "Topluluk", value: "Eğitim • Sinyaller • Kopya İşlem" },
      ],
      quotesPanel: {
        title: "Piyasa Kurları",
        subtitle: "5 Forex • 5 Kripto • 6 ABD Hissesi • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Tümü (16)",
        tabForex: "Forex (5)",
        tabCrypto: "Kripto (5)",
        tabStocks: "Hisseler (6)",
        calendarBtn: "Takvim",
        calculatorBtn: "Lot Hesaplayıcı",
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
        calendarModal: {
          badge: "GERÇEK ZAMANLI • EKONOMİK TAKVİM",
          title: "Ekonomik Takvim ve Piyasa Haberleri",
          subtitle: "Anlık makroekonomik gelişmeler — detaylar ve kaynak haberler için herhangi bir habere tıklayın.",
          refreshBtn: "Yenile",
          updatedPrefix: "Güncelleme:",
          autoRefreshNote: "5 dakikada bir otomatik yenileme",
          filterAll: "Tüm Haberler",
          filterHigh: "Yüksek Önem",
          filterMedium: "Orta Önem",
          filterLow: "Düşük Önem",
          closeBtn: "Kapat",
          legendNote: "3 Boğa — yüksek etki • 2 Boğa — orta etki • 1 Boğa — düşük etki",
          viewFeedTab: "Haberler ve Linkler",
          viewWidgetTab: "TradingView Aracı",
          colTime: "Saat",
          colCurrency: "Para Birimi",
          colImpact: "Önem",
          colEvent: "Olay / Haber",
          colActual: "Açıklanan",
          colForecast: "Beklenti",
          colPrevious: "Önceki",
          openNewsLabel: "Haberler",
          openSourceLabel: "Kaynak",
          loadingText: "Ekonomik takvim verileri yükleniyor...",
          emptyText: "Seçili filtreye uygun etkinlik bulunamadı.",
        },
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
      title: "ForexTraining Life Hikayesi: Öğretmenimizin Tecrübesinden Trading Ekosistemine",
      subtitle:
        "2020 yılında öğretmenimizin uzun yıllara dayanan tecrübesiyle başlayan, öğrencilerini bir araya getiren ve modern bir eğitim, analiz ve kopya işlem ekosistemine dönüşen yolculuk.",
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
        "ForexTraining Life'ın hikayesi, uzun yıllara dayanan piyasa tecrübesine sahip öğretmenimizin projenin temelini attığı 2020 yılında başladı. Onun oluşturduğu isim, marka ve vizyon, zamanla finans piyasalarında profesyonel gelişime odaklanan aynı düşüncedeki insanları bir araya getirdi.",
        "Onun rehberliğinde trading eğitimi aldık, pratik bilgi edindik, piyasayı analiz etmeyi, risk yönetmeyi ve ticarette disiplinin, sistematik yaklaşımın ve sürekli gelişimin ne kadar hayati olduğunu öğrendik.",
        "Zaman içinde öğrenciler arasında öğretmenimizin başlattığı işi sürdürmeye ve bir üst seviyeye taşımaya karar veren güçlü bir ekip oluştu. ForexTraining Life web sitesi ve topluluğu fikri böyle doğdu: yeni başlayan traderların piyasayı öğrenmesine yardımcı olmayı, pratik tecrübeyi paylaşmayı, destek sunmayı ve birlikte yeni profesyonel başarılara ulaşmayı hedefleyen bütüncül bir trading ekosistemi.",
        "Bu projenin kurulmasında ve gelişiminde öğretmenimiz büyük bir rol oynadı. Onun bilgisi, tecrübesi ve uzun yıllara yayılan emeği, bugün geliştirmeye ve iyileştirmeye devam ettiğimiz sistemin temelini oluşturdu.",
        "Ortak çalışmalarımızın en önemli odak noktalarından biri, onun özgün ticaret aracının — finans piyasalarında altı yılı aşkın süredir kullanılan özel indikatörün — geliştirilmesi ve otomasyonu oldu. Bu süreçte farklı piyasa koşullarından geçen indikatör, trading metodolojimizin temeline yerleşti.",
        "Bu temel üzerine 7/24 çalışan otomatik bir trading algoritması geliştirildi. Algoritma, H1 ve H4 zaman dilimlerinde piyasayı analiz ederek hem gün içi (intraday) hem de orta vadeli işlemleri yönetir.",
        "Algoritma, açık pozisyonların kapsamlı yönetimini sağlar: stop-loss'u takip etme (trailing stop), işlemleri başabaş noktasına çekme ve diğer pozisyon yönetim araçları. Kopya işlem (copy trading) teknolojisi sayesinde işlem kararları her katılımcının depozito büyüklüğüne uyum sağlayabilir.",
        "Bugün ForexTraining Life sadece bir web sitesi veya trader topluluğu değil; öğrencilerin, öğretmenlerinin bilgi ve tecrübesi üzerine kurduğu bir ekosistemdir. Onun başlattığı yolu devam ettirmek, yeni nesil traderlara destek olmak, tecrübemizi paylaşmak ve modern ticaret araçlarını birlikte geliştirmek için birleştik.",
        "ForexTraining Life, uzun yıllara dayanan pratik tecrübenin, mentorluğun ve ortak çalışmanın sonucudur. Tek bir öğretmenle başlayan, öğrencilerini birleştiren ve her yeni katılımcıyla büyümeye devam eden bir yolculuktur.",
      ],
      counters: [
        { value: "17+", label: "Yıl Öğretmen Tecrübesi", accent: "gold" },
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
          "Program, trading dünyasına ilk adımlarını atan yeni başlayanlar kadar stratejisini sistematikleştirmek isteyen deneyimli profesyoneller için de uygundur. Adım adım ilerleyen eğitim rotası, piyasa yapısı ve CME opsiyon seviyelerinden bağımsız analiz ve disiplinli risk yönetimine kadar uzanır.",
        roadmapTitle: "Eğitim Yol Haritası",
        programTitle: "Program Modülleri:",
        modules: [
          "Piyasa yapısı analizi ve gerçek trendin belirlenmesi",
          "CME opsiyon seviyeleri",
          "Profesyonel risk yönetimi ve trading psikolojisi",
          "Temel piyasa analizi ve ekonomik takvim okuma",
          "Teknik analizde Smart Money yaklaşımı",
          "Price Action: mum ve grafik formasyonları",
          "Destek ve direnç seviyeleri, dinamik destek ve direnç",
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
        tag: "AÇIK BİLGİ KANALI VE KAPALI SİNYALLER",
        title: "İşlem Sinyalleri ve Tahminler",
        description:
          "@InfoForexTrainingLife, başlıca enstrümanlarda gün içi piyasa yönlerini paylaşan açık erişimli bilgi kanalımızdır. Kesin işlem sinyalleri, öneriler ve mentor analizleri ise kapalı Telegram kanalımızda yayınlanır.",
        features: [
          "Açık bilgi kanalı: başlıca enstrümanlarda gün içi yön analizleri ve piyasa görünümü",
          "Kapalı mentor kanalı: kesin işlem sinyalleri, öneriler ve detaylı piyasa incelemeleri",
          "Kapalı kanalda net işlem parametreleri: Entry, Stop-Loss, Take-Profit ve Trailing Stop",
          "Aktif pozisyon takibi: başabaş (BE) ve kısmi kâr realizasyonu",
        ],
        ctaLabel: "Telegram'a Katıl @InfoForexTrainingLife",
        privateChannelTitle: "Mentordan Kesin Sinyaller İçin Kapalı Kanal",
        privateChannelNote:
          "Daha detaylı piyasa incelemesi ve mentordan kesin işlem sinyalleri ile öneriler almak için kapalı Telegram kanalımız bulunur. Önce açık bilgi kanalımız @InfoForexTrainingLife'a katılın — kapalı kanala geçiş oradan yönlendirilir.",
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
        liveBtnLabel: "Canlı İşlem İstatistikleri",
        disclaimer:
          "Finansal piyasalarda işlem yapmak risk içerir; geçmiş sonuçlar gelecekteki getiriyi garanti etmez. Kopya işlem bağlantısı için Telegram: @kealem777.",
        liveModal: {
          badge: "CANLI İZLEME • 7/24 H1",
          title: "Canlı İşlem İstatistikleri",
          closeLabel: "Kapat",
          connectBtnLabel: "Telegram ile Bağlan",
          widgetCardTitle: "VitaNex AItradeBot v5.05",
          widgetSubtitle:
            "Getiri, düşüş, özkaynak eğrisi ve kapanan işlemlerin gerçek zamanlı doğrudan takibi.",
          verifiedTrackLabel: "Doğrudan Terminal Akışı",
          verifiedPrivLabel: "Her 5 Dk Otomatik Senkron",
          refreshLabel: "Yenile",
          expandLabel: "Canlı Monitörü Aç",
          tabGain: "Getiri %",
          tabProfit: "Kâr $",
          tabSummary: "İşlemler",
          autoSyncNote:
            "Veriler her 5 dakikada bir doğrudan işlem sunucusundan otomatik olarak aktarılır.",
          kpiGain: "Getiri",
          kpiMonthly: "Aylık",
          kpiDrawdown: "Maks. Düşüş",
          kpiTrades: "İşlemler",
          winRateLabel: "Kazanma",
          openPosLabel: "Açık",
          updatedLabel: "Güncellendi",
          noTradesYet: "Kapanan işlem bekleniyor",
          waitingNote:
            "Monitör aktif ve her 5 dakikada bir güncelleniyor. Kapanan işlemler burada otomatik görünür.",
          loadErrorNote: "İstatistik akışı yüklenemedi. Yenilemeyi deneyin.",
          colPair: "Parite",
          colSide: "Yön",
          colProfit: "Sonuç",
          colDate: "Kapanış",
          pairsLabel: "Aktif Enstrümanlar (10 Parite • H1)",
          highlights: [
            "%50 + Başabaş + Trailing SL",
            "Take Profit 1:2",
            "Günlük +%3 Koruma / 12sa Mola",
          ],
          comingSoonTitle: "Resmi İstatistikler Çok Yakında",
          comingSoonDesc:
            "Algoritmanın gerçek zamanlı işlem performansı yakında burada görüntülenecektir.",
        },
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
        "İlgili içeriği ayrı bir pencerede açmak için aşağıdaki herhangi bir sekmeye tıklayın. Instagram Öne Çıkanlar'dan gerçek yorumlar ve orijinal Telegram işlem ekran görüntüleri yayında; video yorumlar ve öğrenci hikayeleri kademeli olarak eklenecektir.",
      comingSoonTag: "YAKINDA",
      publishedTag: "YAYINLANDI",
      clickToZoom: "Büyütmek için tıklayın",
      closePreview: "Kapat",
      openWindow: "Aç",
      textSoonNote: "Gerçek müşterilerimizin ve öğrencilerimizin yazılı yorumları toplanıyor ve kademeli olarak bu pencereye eklenecektir.",
      videoSoonNote: "Topluluk üyelerimizin video yorumları hazırlanıyor ve yakında bu sekmede yayınlanacaktır.",
      storySoonNote: "Öğrencilerimizin detaylı gelişim hikayeleri yayınlandıkça buraya eklenecektir.",
      cards: [
        {
          kind: "text",
          tag: "YAZILI YORUMLAR",
          title: "Yazılı Üye Değerlendirmeleri",
          desc: "Instagram (@eminalischev) üzerinden paylaşılan gerçek öğrenci, mezun ve takipçi yorumları.",
          meta: "9 yorum • Instagram",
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
    productsModal: {
      badge: "ÜRÜNLERİMİZ • FTL EKOSİSTEMİ",
      title: "ForexTraining Life İşlem Ürünleri",
      subtitle:
        "Manuel işlem, 7/24 otomatik kopya işlem ve hassas risk hesaplama için topluluğumuzun özgün çözümleri.",
      closeLabel: "Kapat",
      studioCredit: "VitaNeX Digital Studio tarafından geliştirildi",
      indicator: {
        name: "ForexTraining Life Indicator",
        tag: "6+ YIL POZİTİF • MANUEL KONTROL",
        storyParagraphs: [
          "ForexTraining Life Indicator, öğretmenimizin ve profesyonel ekibimizin en kârlı, güvenilir ve yıllarca test edilmiş stratejilerini tek çatı altında toplayan özgün göstergedir. Her filtreleme adımı piyasa gürültüsünü elemek ve güçlü senaryoları öne çıkarmak için canlı grafiklerde geliştirilmiştir.",
          "İndikatör 6 yılı aşkın süredir finans piyasalarında pozitif performansla aktif olarak çalışmaktadır. Net giriş sinyalleri ve kritik tepki bölgeleri üretir; ancak işlemler tamamen manuel yönetimle açılır — her pozisyonda ve risk yönetiminde %100 kontrol trader'dadır.",
        ],
        features: [
          "Topluluğun en kârlı ve güvenilir stratejilerini birleştirir",
          "Canlı piyasada 6 yılı aşkın pozitif istatistik geçmişi",
          "Tamamen manuel yönetim ve tüm işlemlerde tam kontrol",
          "Forex, Altın XAU/USD ve Kripto için net sinyaller",
        ],
        ctaLabel: "İndikatör Hakkında Bilgi Al (@EminForexTrainingLife)",
      },
      bot: {
        name: "VitaNext AI TradeBot",
        tag: "7/24 OTOMASYON • KOPYA İŞLEM",
        storyParagraphs: [
          "VitaNext AI TradeBot, tüm işlem sürecini otomatikleştirmek için ForexTraining Life Indicator temelinde geliştirilmiş akıllı bir robot danışmandır. Algoritma indikatör sinyallerini duygudan ve gecikmeden uzak biçimde hassasiyetle uygular.",
          "Danışman indikatör sinyallerine göre işlemleri otomatik açar, hemen Stop-Loss ve Take-Profit koyar, piyasada 7/24 kesintisiz işlem yapar, fiyat lehine ilerledikçe Stop-Loss'u başabaş noktasına çeker ve kârı Take-Profit'te kapatır. Kopya işlem altyapımızda kullanılır, her bakiye boyutuna uyum sağlar ve yeni başlayanlar için de son derece uygundur.",
        ],
        features: [
          "ForexTraining Life Indicator tabanlı tam otomatik işlem altyapısı",
          "Sinyallere göre işlem açar, anında Stop-Loss ve Take-Profit koyar",
          "7/24 çalışır, Stop-Loss'u başabaşa taşır ve TP ile kapatır",
          "Kopya işlem teknolojisinde kullanılır ve yeni başlayanlara uygundur",
        ],
        ctaLabel: "Kopya İşleme Bağlan (@kealem777)",
      },
      calculator: {
        name: "TradeSize — Lot Hesaplayıcı",
        tag: "ÜCRETSİZ ARAÇ • WEB UYGULAMASI",
        description:
          "Forex, Altın XAU/USD ve Kripto paralar için özel lot ve işlem riski hesaplama aracımız. Depozitonuz ve Stop-Loss mesafenize göre doğru pozisyon hacmini saniyeler içinde hesaplar. Hesaplayıcıyı açmak için karta tıklayın.",
        features: [
          "Tam pozisyon hacminin (lot) anlık hesaplanması",
          "Hesap bakiyesine göre sıkı risk yüzdesi kontrolü",
          "Mobil ve masaüstünde hızlı ve pratik kullanım",
        ],
        ctaLabel: "TradeSize Hesaplayıcıyı Aç",
        madeByNote: "VitaNeX Digital Studio tarafından ForexTraining Life için özel olarak geliştirildi",
      },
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
      products: "Productos",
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
      welcomeLine: "Forex & Crypto Channel • Comunidad de traders • 17+ años de experiencia del maestro",
      animatedTitle: "ForexTraining Life",
      slogan: "Una comunidad de personas apasionadas por el trading",
      subtitle:
        "Un canal y comunidad viva de traders que operan, enseñan, comparten análisis de estructura y opciones, publican señales diarias y ofrecen copy trading con nuestro indicador (6+ años).",
      ctaEducation: "Formación",
      ctaSignals: "Señales de Trading",
      ctaCopyTrading: "Copy Trading",
      highlights: [
        { label: "Enfoque de mercado", value: "XAU/USD • Forex • Cripto" },
        { label: "Experiencia del maestro", value: "17+ años de trading real. Indicador 6+ años" },
        { label: "Comunidad", value: "Formación • Señales • Copy Trading" },
      ],
      quotesPanel: {
        title: "Cotizaciones del Mercado",
        subtitle: "5 Forex • 5 Cripto • 6 Acciones EE. UU. • TradingView",
        liveBadge: "TRADINGVIEW",
        tabAll: "Todos (16)",
        tabForex: "Forex (5)",
        tabCrypto: "Cripto (5)",
        tabStocks: "Acciones (6)",
        calendarBtn: "Calendario",
        calculatorBtn: "Calculadora de Lote",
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
        calendarModal: {
          badge: "TIEMPO REAL • CALENDARIO ECONÓMICO",
          title: "Calendario Económico en Tiempo Real",
          subtitle: "Eventos macroeconómicos clave — haz clic en cualquier noticia para abrir detalles y fuente oficial.",
          refreshBtn: "Actualizar",
          updatedPrefix: "Actualizado:",
          autoRefreshNote: "Actualización automática cada 5 min",
          filterAll: "Todos",
          filterHigh: "Alta importancia",
          filterMedium: "Importancia media",
          filterLow: "Baja importancia",
          closeBtn: "Cerrar",
          legendNote: "3 Toros — impacto alto • 2 Toros — impacto medio • 1 Toro — impacto bajo",
          viewFeedTab: "Eventos y Enlaces",
          viewWidgetTab: "Widget TradingView",
          colTime: "Hora",
          colCurrency: "Divisa",
          colImpact: "Impacto",
          colEvent: "Evento / Noticia",
          colActual: "Actual",
          colForecast: "Previsión",
          colPrevious: "Anterior",
          openNewsLabel: "Noticias",
          openSourceLabel: "Fuente",
          loadingText: "Cargando eventos del calendario económico...",
          emptyText: "No hay eventos para el filtro seleccionado.",
        },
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
      title: "Historia de ForexTraining Life: de la experiencia de nuestro maestro a un ecosistema de trading",
      subtitle:
        "Un camino que comenzó en 2020 con los años de experiencia de nuestro maestro, unió a sus alumnos y creció hasta convertirse en un ecosistema moderno de formación, análisis y copy trading.",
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
        "La historia de ForexTraining Life comenzó en 2020, cuando nuestro maestro —quien ya contaba con muchos años de experiencia en los mercados— sentó las bases del futuro proyecto al crear el nombre, la marca y una visión que con el tiempo reunió a personas afines interesadas en crecer profesionalmente en los mercados financieros.",
        "Bajo su guía nos formamos en trading, adquirimos conocimientos prácticos, aprendimos a analizar el mercado, a gestionar el riesgo y a comprender cuán esenciales son la disciplina, el enfoque sistemático y la mejora continua.",
        "Con el tiempo, entre sus alumnos se consolidó un equipo con los mismos valores que decidió continuar la labor iniciada por nuestro maestro y llevarla a un nuevo nivel. Así nació la idea del sitio web y la comunidad ForexTraining Life: un ecosistema integral de trading cuyo objetivo principal es ayudar a los traders principiantes a dominar el mercado, compartir experiencia práctica, brindar apoyo y avanzar juntos hacia nuevos logros profesionales.",
        "Nuestro maestro desempeñó un papel fundamental en la creación y evolución de este proyecto. Su conocimiento, su experiencia y sus años de dedicación se convirtieron en los cimientos de todo lo que hoy desarrollamos y seguimos perfeccionando.",
        "Uno de los pilares clave de nuestro trabajo conjunto fue apoyar el desarrollo y la automatización de su creación: un indicador propio que lleva más de seis años utilizándose en los mercados financieros. A lo largo de este tiempo ha superado distintos escenarios de mercado y se ha convertido en la base de nuestra metodología.",
        "Sobre esa base se creó un algoritmo de trading automatizado que funciona 24/7. Analiza el mercado y gestiona operaciones en los marcos temporales H1 y H4, abarcando tanto la operativa intradía como la de medio plazo.",
        "El algoritmo contempla una gestión integral de las posiciones abiertas: ajuste dinámico de stop-loss, paso de operaciones a breakeven y otras herramientas de acompañamiento. Gracias a la tecnología de copy trading, las decisiones operativas pueden adaptarse al tamaño del depósito de cada participante.",
        "Hoy, ForexTraining Life no es solo un sitio web o una comunidad de traders. Es un ecosistema creado por alumnos a partir del conocimiento y la experiencia de su maestro. Nos unimos para continuar su legado, ayudar a nuevas generaciones de traders, compartir experiencia y desarrollar juntos herramientas modernas de trading.",
        "ForexTraining Life es el resultado de muchos años de experiencia práctica, mentoría y trabajo en equipo. Es un camino que comenzó con un maestro, unió a sus alumnos y sigue creciendo junto a cada nuevo miembro.",
      ],
      counters: [
        { value: "17+", label: "Años de experiencia del maestro", accent: "gold" },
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
          "El programa está diseñado tanto para principiantes que dan sus primeros pasos en el trading como para profesionales con experiencia que buscan sistematizar su operativa. La ruta formativa te lleva paso a paso desde la estructura del mercado y los niveles de opciones CME hasta el análisis independiente y la gestión profesional del riesgo.",
        roadmapTitle: "Ruta del programa de formación",
        programTitle: "Módulos del programa:",
        modules: [
          "Análisis de la estructura del mercado e identificación de la tendencia real",
          "Niveles de opciones CME",
          "Gestión profesional del riesgo y psicología del trading",
          "Análisis fundamental del mercado y lectura del calendario económico",
          "Smart Money en el análisis técnico",
          "Price Action: patrones de velas y patrones gráficos",
          "Niveles de soporte y resistencia, y niveles dinámicos de soporte y resistencia",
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
        tag: "CANAL INFORMATIVO ABIERTO Y CANAL PRIVADO",
        title: "Señales de Trading y Pronósticos",
        description:
          "@InfoForexTrainingLife es nuestro canal informativo de acceso abierto con la dirección intradía de los principales instrumentos. Las señales exactas de trading, recomendaciones y análisis detallados del mentor se publican en nuestro canal privado de Telegram.",
        features: [
          "Canal informativo abierto: dirección intradía de los principales instrumentos y referencias clave",
          "Canal privado del mentor: señales exactas de trading, recomendaciones y análisis en profundidad",
          "Parámetros precisos en el canal privado: Entry, Stop-Loss, Take-Profit y Trailing Stop",
          "Seguimiento activo de operaciones: paso a breakeven y cierres parciales",
        ],
        ctaLabel: "Unirse a Telegram @InfoForexTrainingLife",
        privateChannelTitle: "Canal Privado con Señales Exactas del Mentor",
        privateChannelNote:
          "Para un análisis más detallado del mercado y recibir señales exactas y recomendaciones del mentor contamos con un canal privado de Telegram. Entra primero en nuestro canal informativo abierto @InfoForexTrainingLife y desde allí te indicaremos cómo unirte al canal privado.",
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
        liveBtnLabel: "Trading en tiempo real",
        disclaimer:
          "Operar en mercados financieros implica riesgo; resultados pasados no garantizan rentabilidad futura. Consulta la conexión por Telegram: @kealem777.",
        liveModal: {
          badge: "LIVE MONITOR • 24/7 H1",
          title: "Trading en tiempo real",
          closeLabel: "Cerrar",
          connectBtnLabel: "Conectar por Telegram",
          widgetCardTitle: "VitaNex AItradeBot v5.05",
          widgetSubtitle:
            "Monitoreo directo en tiempo real de rentabilidad, drawdown, curva de equidad y operaciones cerradas.",
          verifiedTrackLabel: "Flujo Directo del Terminal",
          verifiedPrivLabel: "Sincronización Cada 5 Min",
          refreshLabel: "Actualizar",
          expandLabel: "Abrir Monitor en Vivo",
          tabGain: "Rentabilidad %",
          tabProfit: "Beneficio $",
          tabSummary: "Operaciones",
          autoSyncNote:
            "Los datos se envían automáticamente directamente desde el servidor cada 5 minutos.",
          kpiGain: "Rentabilidad",
          kpiMonthly: "Mensual",
          kpiDrawdown: "Drawdown máx.",
          kpiTrades: "Operaciones",
          winRateLabel: "Acierto",
          openPosLabel: "Abiertas",
          updatedLabel: "Actualizado",
          noTradesYet: "Esperando operaciones cerradas",
          waitingNote:
            "El monitor está activo y se actualiza cada 5 minutos. Las operaciones cerradas aparecerán aquí automáticamente.",
          loadErrorNote: "No se pudo cargar el flujo de estadísticas. Intenta actualizar.",
          colPair: "Par",
          colSide: "Tipo",
          colProfit: "Resultado",
          colDate: "Cerrada",
          pairsLabel: "Instrumentos Activos (10 Pares • H1)",
          highlights: [
            "50% + BE + Trailing SL",
            "Take Profit 1:2",
            "Protección Diaria +3% / Pausa 12h",
          ],
          comingSoonTitle: "Estadísticas Oficiales Próximamente",
          comingSoonDesc:
            "El seguimiento en tiempo real de la operativa del algoritmo aparecerá aquí pronto.",
        },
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
        "Haz clic en cualquier pestaña para abrir una ventana dedicada con su contenido. Las reseñas reales de Instagram y las capturas originales de Telegram ya están publicadas; las video-reseñas e historias completas se irán añadiendo gradualmente.",
      comingSoonTag: "PRONTO",
      publishedTag: "PUBLICADO",
      clickToZoom: "Haz clic para ampliar",
      closePreview: "Cerrar",
      openWindow: "Abrir",
      textSoonNote: "Las reseñas escritas reales de nuestros clientes y alumnos se están recopilando y se añadirán gradualmente en esta ventana.",
      videoSoonNote: "Los testimonios en video de nuestros miembros están en preparación y aparecerán aquí pronto.",
      storySoonNote: "Las historias completas de progreso de nuestros alumnos se publicarán aquí gradualmente.",
      cards: [
        {
          kind: "text",
          tag: "RESEÑAS DE TEXTO",
          title: "Opiniones escritas de alumnos",
          desc: "Opiniones reales de alumnos, graduados y suscriptores compartidas en Instagram (@eminalischev).",
          meta: "9 reseñas • Instagram",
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
    productsModal: {
      badge: "PRODUCTOS • ECOSISTEMA FTL",
      title: "Productos de Trading ForexTraining Life",
      subtitle:
        "Herramientas propias desarrolladas por la comunidad para operativa manual, copy trading automático 24/7 y cálculo preciso de riesgo.",
      closeLabel: "Cerrar",
      studioCredit: "Desarrollado por VitaNeX Digital Studio",
      indicator: {
        name: "ForexTraining Life Indicator",
        tag: "6+ AÑOS EN POSITIVO • GESTIÓN MANUAL",
        storyParagraphs: [
          "ForexTraining Life Indicator es nuestra herramienta insignia propia que reúne las estrategias de trading más rentables, fiables y contrastadas de nuestro maestro y del equipo de traders. Cada filtro ha sido perfeccionado sobre cotizaciones reales para descartar el ruido del mercado y destacar escenarios de alta probabilidad.",
          "El indicador lleva más de 6 años operando en mercados financieros reales con estadística positiva pese a los cambios del mercado. Genera señales claras de entrada y zonas clave de reacción, manteniendo una gestión 100% manual: el trader decide cada operación y conserva el control absoluto de su capital y su riesgo.",
        ],
        features: [
          "Reúne las estrategias más rentables y fiables de la comunidad",
          "Más de 6 años de trayectoria positiva en mercados reales",
          "Gestión exclusivamente manual y control total del trader",
          "Señales precisas para Forex, Oro XAU/USD y Cripto",
        ],
        ctaLabel: "Consultar por el Indicador (@EminForexTrainingLife)",
      },
      bot: {
        name: "VitaNext AI TradeBot",
        tag: "AUTOMATIZACIÓN 24/7 • COPY TRADING",
        storyParagraphs: [
          "VitaNext AI TradeBot es un asesor robot inteligente creado sobre la base de ForexTraining Life Indicator para automatizar por completo el proceso operativo. El algoritmo ejecuta con precisión las señales del indicador sin emociones, demoras ni errores humanos.",
          "El bot abre operaciones por sí mismo según las señales del indicador, coloca de inmediato Stop-Loss y Take-Profit, opera 24/7 en el mercado, ajusta el Stop-Loss a breakeven conforme avanza el precio y cierra ganancias en Take-Profit. Impulsa nuestra tecnología de copy trading, se adapta a cualquier depósito y es ideal incluso para principiantes.",
        ],
        features: [
          "Basado en ForexTraining Life Indicator con automatización total",
          "Abre operaciones por señal con Stop-Loss y Take-Profit automáticos",
          "Opera 24/7, mueve Stop-Loss a breakeven y cierra en TP",
          "Integrado en nuestro copy trading y apto para principiantes",
        ],
        ctaLabel: "Conectar Copy Trading (@kealem777)",
      },
      calculator: {
        name: "TradeSize — Calculadora de Lote",
        tag: "HERRAMIENTA GRATUITA • WEB APP",
        description:
          "Calculadora propia de tamaño de lote y riesgo por operación para Forex, Oro XAU/USD y criptomonedas. Permite calcular al instante el volumen exacto según tu depósito y distancia de Stop-Loss. Haz clic en la tarjeta para abrir la calculadora.",
        features: [
          "Cálculo instantáneo del volumen exacto de posición (lotaje)",
          "Control estricto del porcentaje de riesgo por operación",
          "Diseño ágil para usar desde móvil u ordenador",
        ],
        ctaLabel: "Abrir Calculadora TradeSize",
        madeByNote: "Desarrollado por VitaNeX Digital Studio especialmente para ForexTraining Life",
      },
    },
  },
};

export function getT(lang: Language): TranslationSchema {
  return translations[lang];
}
