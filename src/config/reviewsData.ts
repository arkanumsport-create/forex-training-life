import type { Language } from "@/context/AppSettingsContext";

export interface TextReviewItem {
  id: string;
  image: string;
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

export const TEXT_REVIEWS: TextReviewItem[] = [
  {
    id: "vitaliy",
    image: "/reviews/text/review-vitaliy.jpg",
    author: {
      ru: "Виталий, 40 лет",
      en: "Vitaliy, 40",
      tr: "Vitaliy, 40",
      es: "Vitaliy, 40",
    },
    role: {
      ru: "Бизнесмен | Венесуэла • Обучение 3 месяца",
      en: "Entrepreneur | Venezuela • 3-Month Course",
      tr: "İş İnsanı | Venezuela • 3 Aylık Eğitim",
      es: "Empresario | Venezuela • Curso de 3 meses",
    },
    badge: {
      ru: "ОТЗЫВ УЧЕНИКА • КУРС ПО ФОРЕКС",
      en: "STUDENT REVIEW • FOREX COURSE",
      tr: "ÖĞRENCİ YORUMU • FOREX KURSU",
      es: "OPINIÓN DE ALUMNO • CURSO FOREX",
    },
    quote: {
      ru: "«Спустя три месяца плотной теории и практики я наконец перестал торговать наугад и начал открывать свои первые осознанные сделки.»",
      en: "“After three months of intensive theory and practice, I stopped trading at random and began opening conscious, structured trades.”",
      tr: "“Üç aylık yoğun teori ve pratiğin ardından rastgele işlem açmayı bırakıp bilinçli ve planlı işlemlere başladım.”",
      es: "«Tras tres meses de intensa teoría y práctica, dejé de operar al azar y comencé a abrir operaciones conscientes y estructuradas.»",
    },
  },
  {
    id: "vladimir",
    image: "/reviews/text/review-vladimir.jpg",
    author: {
      ru: "Владимир, 41 год",
      en: "Vladimir, 41",
      tr: "Vladimir, 41",
      es: "Vladimir, 41",
    },
    role: {
      ru: "Россия, Ростов-на-Дону • Индивидуальное обучение",
      en: "Russia, Rostov-on-Don • Individual Training",
      tr: "Rusya, Rostov-na-Donu • Birebir Eğitim",
      es: "Rusia, Rostov del Don • Formación individual",
    },
    badge: {
      ru: "ОТЗЫВ УЧЕНИКА • КУРС ПО ФОРЕКС",
      en: "STUDENT REVIEW • FOREX COURSE",
      tr: "ÖĞRENCİ YORUMU • FOREX KURSU",
      es: "OPINIÓN DE ALUMNO • CURSO FOREX",
    },
    quote: {
      ru: "«Индивидуальные занятия, разбор домашних заданий до мелочей, рабочая стратегия и железная дисциплина на рынке.»",
      en: "“Individual lessons, detailed homework reviews, a working strategy, and ironclad market discipline.”",
      tr: "“Birebir dersler, detaylı ödev incelemeleri, çalışan bir strateji ve piyasada sağlam bir disiplin.”",
      es: "«Clases individuales, revisión minuciosa de tareas, una estrategia sólida y disciplina férrea en el mercado.»",
    },
  },
  {
    id: "olga",
    image: "/reviews/text/review-olga.jpg",
    author: {
      ru: "Ольга, 30 лет",
      en: "Olga, 30",
      tr: "Olga, 30",
      es: "Olga, 30",
    },
    role: {
      ru: "Казахстан • Учитель, подписчица канала",
      en: "Kazakhstan • Teacher & Channel Subscriber",
      tr: "Kazakistan • Öğretmen, Kanal Takipçisi",
      es: "Kazajistán • Profesora y suscriptora",
    },
    badge: {
      ru: "ОТЗЫВ ПОДПИСЧИЦЫ • ТРЕЙДИНГ НА ФОРЕКС",
      en: "SUBSCRIBER REVIEW • FOREX TRADING",
      tr: "TAKİPÇİ YORUMU • FOREX TRADING",
      es: "OPINIÓN DE SUSCRIPTORA • FOREX",
    },
    quote: {
      ru: "«Вот уже больше пяти лет я стабильно торгую в плюс и продолжаю работать по принципам, которые почерпнула на канале.»",
      en: "“For over five years I have been trading consistently in profit following the core principles shared on the channel.”",
      tr: "“Beş yılı aşkın süredir kanalda öğrendiğim prensiplerle istikrarlı bir şekilde artıda işlem yapıyorum.”",
      es: "«Llevo más de cinco años operando de forma constante en positivo siguiendo los principios aprendidos en el canal.»",
    },
  },
  {
    id: "yaroslav",
    image: "/reviews/text/review-yaroslav.jpg",
    author: {
      ru: "Ярослав, 25 лет",
      en: "Yaroslav, 25",
      tr: "Yaroslav, 25",
      es: "Yaroslav, 25",
    },
    role: {
      ru: "Россия, Владимир • Выпускник ВлГУ (Экономика и право)",
      en: "Russia, Vladimir • Economics & Law Graduate",
      tr: "Rusya, Vladimir • Ekonomi ve Hukuk Mezunu",
      es: "Rusia, Vladímir • Graduado en Economía",
    },
    badge: {
      ru: "ОТЗЫВ УЧЕНИКА • КУРС ПО ФОРЕКС",
      en: "STUDENT REVIEW • FOREX COURSE",
      tr: "ÖĞRENCİ YORUMU • FOREX KURSU",
      es: "OPINIÓN DE ALUMNO • CURSO FOREX",
    },
    quote: {
      ru: "«Вместо сухой теории я увидел, как работают реальные алгоритмы движения цены, управление рисками и торговая дисциплина.»",
      en: "“Instead of dry textbook theory, I saw how real price action, risk management, and trading discipline work in practice.”",
      tr: "“Kuru teori yerine gerçek fiyat hareketlerinin, risk yönetiminin ve işlem disiplininin nasıl işlediğini gördüm.”",
      es: "«En lugar de teoría abstracta, vi cómo funcionan en la práctica el movimiento real del precio, el riesgo y la disciplina.»",
    },
  },
];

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
