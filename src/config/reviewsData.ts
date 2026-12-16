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

export const TEXT_REVIEWS: TextReviewItem[] = [
  {
    id: "ig-review-01",
    image: "/reviews/text/ig-review-01.jpg",
    badge: {
      ru: "INSTAGRAM • 10.09.2025",
      en: "INSTAGRAM • 10.09.2025",
      tr: "INSTAGRAM • 10.09.2025",
      es: "INSTAGRAM • 10.09.2025",
    },
    author: {
      ru: "Ученик на проп-счёте и подписчики",
      en: "Prop Account Student & Subscribers",
      tr: "Prop Hesap Öğrencisi ve Takipçiler",
      es: "Alumno en Prop Firm y Suscriptores",
    },
    role: {
      ru: "Проп-трейдинг (Consistency Score 79% Good) • EUR/USD",
      en: "Prop Trading (Consistency Score 79% Good) • EUR/USD",
      tr: "Prop Trading (Consistency Score %79 Good) • EUR/USD",
      es: "Prop Trading (Consistency Score 79% Good) • EUR/USD",
    },
    quote: {
      ru: "«Мне очень нравится ваше отношение к подписчикам — всегда на обратной связи и помогаете с вопросами. Прям от души всё объясняете, видно, что вы опытный трейдер».",
      en: "\"I really appreciate your attitude toward subscribers — always responsive and genuinely helpful. You explain everything from the heart; it's clear you are an experienced trader.\"",
      tr: "\"Takipçilere yaklaşımınız çok değerli, her zaman geri dönüş yapıp yardımcı oluyorsunuz. İçtenlikle anlatmanızdan deneyimli bir trader olduğunuz belli.\"",
      es: "\"Valoro mucho cómo atiendes a tus suscriptores, siempre respondiendo y ayudando. Se nota tu experiencia en cada explicación.\"",
    },
  },
  {
    id: "ig-review-02",
    image: "/reviews/text/ig-review-02.jpg",
    badge: {
      ru: "INSTAGRAM • 17.10.2025",
      en: "INSTAGRAM • 17.10.2025",
      tr: "INSTAGRAM • 17.10.2025",
      es: "INSTAGRAM • 17.10.2025",
    },
    author: {
      ru: "Подписчики и разбор недели",
      en: "Subscribers & Weekly Recap",
      tr: "Takipçiler ve Haftalık Özet",
      es: "Suscriptores y Resumen Semanal",
    },
    role: {
      ru: "Точный прогноз по XAU/USD (4340 → 4380) • Обучение",
      en: "Accurate XAU/USD Forecast (4340 → 4380) • Training",
      tr: "Doğru XAU/USD Tahmini (4340 → 4380) • Eğitim",
      es: "Pronóstico XAU/USD (4340 → 4380) • Formación",
    },
    quote: {
      ru: "«Восхищаюсь вашими торговыми знаниями, особенно по золоту: вы сказали, что цена дойдёт до 4340, а она дошла до 4380! Я точно иду к вам на обучение, хочу так же видеть рынок».",
      en: "\"I'm amazed by your trading precision, especially on Gold: you called 4340 and price reached 4380! I am definitely joining your course to learn how to read the market like you.\"",
      tr: "\"Özellikle altın analizlerinizdeki isabete hayran kaldım: 4340 hedefi vermiştiniz, fiyat 4380'e kadar gitti. Kesinlikle eğitiminize katılıp piyasayı sizin gibi görmek istiyorum.\"",
      es: "\"Impresionado con tu precisión en el oro: proyectaste 4340 y llegó a 4380. Sin duda entraré a tu formación para aprender a leer el mercado así.\"",
    },
  },
  {
    id: "ig-review-03",
    image: "/reviews/text/ig-review-03.jpg",
    badge: {
      ru: "INSTAGRAM • 22.12.2024",
      en: "INSTAGRAM • 22.12.2024",
      tr: "INSTAGRAM • 22.12.2024",
      es: "INSTAGRAM • 22.12.2024",
    },
    author: {
      ru: "Выпускники и ученики курса",
      en: "Course Graduates & Students",
      tr: "Kurs Mezunları ve Öğrenciler",
      es: "Graduados y Alumnos del Curso",
    },
    role: {
      ru: "Обратная связь после обучения",
      en: "Post-Training Feedback",
      tr: "Eğitim Sonrası Geri Bildirim",
      es: "Opiniones tras la Formación",
    },
    quote: {
      ru: "«Прошёл у вас обучение и стал понимать рынок — теперь знаю, что не солью. Сплошная благодарность, по вашим рекомендациям уверенно восстанавливаю депозит».",
      en: "\"Completed your training and finally started understanding the market — now I know I won't blow my account. Deep gratitude; following your recommendations to restore my balance.\"",
      tr: "\"Eğitiminizi tamamladım ve piyasayı gerçekten anlamaya başladım, artık hesabımı sıfırlamayacağımı biliyorum. Tavsiyelerinizle bakiyemi toparlıyorum.\"",
      es: "\"Completé tu formación y empecé a entender el mercado de verdad; sé que no quemaré la cuenta. Muy agradecido por tu guía.\"",
    },
  },
  {
    id: "ig-review-04",
    image: "/reviews/text/ig-review-04.jpg",
    badge: {
      ru: "INSTAGRAM • 28.02.2025",
      en: "INSTAGRAM • 28.02.2025",
      tr: "INSTAGRAM • 28.02.2025",
      es: "INSTAGRAM • 28.02.2025",
    },
    author: {
      ru: "Выпускник (2 месяца после курса)",
      en: "Graduate (2 Months Post-Course)",
      tr: "Mezun (Eğitimden 2 Ay Sonra)",
      es: "Graduado (2 Meses tras el Curso)",
    },
    role: {
      ru: "Отчёт доходности и закрытый канал",
      en: "Monthly Performance & Private Channel",
      tr: "Aylık Performans ve Özel Kanal",
      es: "Reporte Mensual y Canal Privado",
    },
    quote: {
      ru: "«2 месяца назад закончил у вас обучение — стал понимать рынок и отбросил лишний шум. Второй месяц чисто на ваших знаниях уже в плюсе, а закрытый канал очень чёткий и понятный».",
      en: "\"Finished your course 2 months ago — started reading the market cleanly without noise. My second month trading purely on your methodology is positive, and the private channel is crystal clear.\"",
      tr: "\"2 ay önce eğitimi bitirdim; piyasayı anlamaya ve gereksiz gürültüden uzak durmaya başladım. İkinci ay tamamen öğrettiklerinizle kârdayım, özel kanalınız çok net.\"",
      es: "\"Terminé el curso hace 2 meses y dejé atrás el ruido. Mi segundo mes aplicando solo tu metodología ya es positivo y el canal privado es clarísimo.\"",
    },
  },
  {
    id: "ig-review-05",
    image: "/reviews/text/ig-review-05.jpg",
    badge: {
      ru: "INSTAGRAM • 28.02.2025",
      en: "INSTAGRAM • 28.02.2025",
      tr: "INSTAGRAM • 28.02.2025",
      es: "INSTAGRAM • 28.02.2025",
    },
    author: {
      ru: "Ученики из переписки с наставником",
      en: "Students from Mentor Chats",
      tr: "Mentör Sohbetlerinden Öğrenciler",
      es: "Alumnos en Chat con el Mentor",
    },
    role: {
      ru: "Сопровождение сделок и закрытие месяца в плюс",
      en: "Live Trade Support & Profitable Month",
      tr: "Canlı İşlem Desteği ve Kârlı Ay",
      es: "Seguimiento en Vivo y Mes en Positivo",
    },
    quote: {
      ru: "«Очередной месяц благодаря вам закрыл в плюс! Обзоры очень помогают, у сигналов всегда есть чёткое обоснование и логика. Вы лучший преподаватель, спасибо за поддержку».",
      en: "\"Closed another month in profit thanks to you! Market reviews help tremendously, and every signal has clear logic and reasoning. Thank you for your mentorship and support.\"",
      tr: "\"Sayenizde bir ayı daha kârla kapattım! Analizler çok yardımcı oluyor, tüm sinyallerin arkasında net bir mantık ve gerekçe var.\"",
      es: "\"Cerré otro mes en positivo gracias a ti. Los análisis ayudan muchísimo y cada señal tiene lógica y fundamento claros.\"",
    },
  },
  {
    id: "ig-review-06",
    image: "/reviews/text/ig-review-06.jpg",
    badge: {
      ru: "INSTAGRAM • 27.03",
      en: "INSTAGRAM • 27.03",
      tr: "INSTAGRAM • 27.03",
      es: "INSTAGRAM • 27.03",
    },
    author: {
      ru: "Отзыв ученицы по программе обучения",
      en: "Student Review on the Training Program",
      tr: "Eğitim Programı Öğrenci Yorumu",
      es: "Reseña de Alumna sobre el Programa",
    },
    role: {
      ru: "17+ лет опыта наставника • XAU/USD и WTI",
      en: "17+ Years Mentor Experience • XAU/USD & WTI",
      tr: "17+ Yıllık Deneyim • XAU/USD ve WTI",
      es: "17+ Años de Experiencia • XAU/USD y WTI",
    },
    quote: {
      ru: "«Ваши уроки стоят в разы дороже нынешней цены! Настолько глубокая информация, проверенная временем, и вы щедро делитесь всем опытом за 17 лет в трейдинге. Настоящий наставник!»",
      en: "\"Your lessons are worth many times their current price! Such deep, time-tested knowledge, and you generously share everything built over 17 years of trading.\"",
      tr: "\"Dersleriniz mevcut fiyatının katbekat fazlasını hak ediyor! 17 yıllık piyasa deneyiminizi hiçbir şeyi saklamadan aktaran harika bir mentörsünüz.\"",
      es: "\"Tus clases valen muchísimo más que su precio actual. Compartes con generosidad toda la profundidad acumulada en 17 años de trading.\"",
    },
  },
  {
    id: "ig-review-07",
    image: "/reviews/text/ig-review-07.jpg",
    badge: {
      ru: "INSTAGRAM • АКТУАЛЬНО",
      en: "INSTAGRAM • RECENT",
      tr: "INSTAGRAM • GÜNCEL",
      es: "INSTAGRAM • RECIENTE",
    },
    author: {
      ru: "Подписчица (разбор XAU/USD)",
      en: "Subscriber (XAU/USD Breakdown)",
      tr: "Takipçi (XAU/USD Analizi)",
      es: "Suscriptora (Análisis XAU/USD)",
    },
    role: {
      ru: "Выход из просадки \$1,000 по прогнозу",
      en: "Recovered \$1,000 Drawdown via Forecast",
      tr: "Tahminle \$1.000 Düşüşten Çıkış",
      es: "Salida de Drawdown de \$1,000",
    },
    quote: {
      ru: "«Я воспользовалась! Благодаря Вашим прогнозам смело вышла из просадки в 1000 долларов в 2:30 ночи. Теперь счастлива. Ваши знания и опыт очень ценны. Благодарю!»",
      en: "\"I followed your breakdown! Thanks to your forecasts, I confidently recovered from a \$1,000 drawdown at 2:30 AM. Your knowledge and experience are priceless!\"",
      tr: "\"Tahmininizden yararlandım! Sayenizde gece 02:30'da \$1.000'lık düşüşten güvenle çıktım. Bilginiz ve tecrübeniz çok kıymetli, teşekkürler!\"",
      es: "\"¡Lo aproveché! Gracias a tus pronósticos salí con confianza de un drawdown de \$1,000 a las 2:30 AM. Tu experiencia es muy valiosa.\"",
    },
  },
  {
    id: "ig-review-08",
    image: "/reviews/text/ig-review-08.jpg",
    badge: {
      ru: "INSTAGRAM • 12.09.2025",
      en: "INSTAGRAM • 12.09.2025",
      tr: "INSTAGRAM • 12.09.2025",
      es: "INSTAGRAM • 12.09.2025",
    },
    author: {
      ru: "Проп-сертификат и ученики",
      en: "Prop Certificate & Students",
      tr: "Prop Sertifikası ve Öğrenciler",
      es: "Certificado Prop y Alumnos",
    },
    role: {
      ru: "Прохождение этапа в проп-компании (Certifier)",
      en: "Prop Firm Challenge Passed (Certifier)",
      tr: "Prop Firm Aşaması Geçildi (Certifier)",
      es: "Fase Prop Firm Superada (Certifier)",
    },
    quote: {
      ru: "«Сертификат за прохождение этапа в проп-компании! Спасибо огромное — закрыл кредит. И отдельное спасибо за уроки: ты классный учитель, которого очень интересно слушать».",
      en: "\"Official certificate for passing a prop firm evaluation! Closed personal debt thanks to the results, and students say it's genuinely engaging to learn in every lesson.\"",
      tr: "\"Prop firm aşamasını geçme sertifikası! Öğrenci borcunu kapattığını paylaştı; dersleri dinlemesi çok keyifli, harika bir öğretmensiniz.\"",
      es: "\"¡Certificado oficial por superar fase de prop firm! Resultados reales y clases que da gusto escuchar.\"",
    },
  },
  {
    id: "ig-review-09",
    image: "/reviews/text/ig-review-09.jpg",
    badge: {
      ru: "INSTAGRAM • АКТУАЛЬНО",
      en: "INSTAGRAM • RECENT",
      tr: "INSTAGRAM • GÜNCEL",
      es: "INSTAGRAM • RECIENTE",
    },
    author: {
      ru: "Подписчица (обучение и прогнозы)",
      en: "Subscriber (Education & Forecasts)",
      tr: "Takipçi (Eğitim ve Analizler)",
      es: "Suscriptora (Formación y Análisis)",
    },
    role: {
      ru: "Осознанный подход вместо слепых сигналов",
      en: "Market Understanding Over Blind Signals",
      tr: "Kör Sinyaller Yerine Piyasa Anlayışı",
      es: "Comprensión Real frente a Señales Ciegas",
    },
    quote: {
      ru: "«Дала себе слово не заходить в сигнальные группы — хочу сама всему научиться. Ваши прогнозы отличаются от тех, что продают за миллионы: в них есть чему учиться и приходит понимание».",
      en: "\"Promised myself not to follow blind signal groups, wanting to learn independently. Your forecasts stand out from expensive courses — there is real logic to learn and true clarity.\"",
      tr: "\"Kör sinyal gruplarına girmemeye söz vermiştim, kendim öğrenmek istiyorum. Sizin analizlerinizde öğrenilecek gerçek mantık ve piyasa anlayışı var.\"",
      es: "\"Me prometí no depender de grupos de señales ciegos. Tus análisis destacan porque enseñan lógica real y ayudan a comprender todo.\"",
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
