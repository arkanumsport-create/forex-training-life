# Архитектура и стек технологий — ForexTraining Life (`D:\Projects\forex-training-life`)

## 1. Стек технологий
- **Фреймворк**: Next.js (App Router, TypeScript), React.
- **Стилизация**: Tailwind CSS (Dark Mode Fintech палитра: `#0B0E14`, `#111622`, `#00E676`, `#FF3D57`, `#F5B041`).
- **Анимации**: Framer Motion (staggered-анимация букв заголовка, переходы секций) + HTML5 Canvas / SVG (анимация свечного графика `XAU/USD`, стрелок тренда и столкновения Быка и Медведя).
- **Иконки**: `lucide-react` + кастомные SVG (Бык, Медведь, Telegram, YouTube).
- **Видео-хаб YouTube**: API роут `/api/youtube` (парсинг официального RSS-фида YouTube-канала `@forextraininglife` с фоллбэком на конфиг в `siteConfig.ts`).
- **PWA**: `public/manifest.json`, `public/sw.js` (кэширование статики и офлайн-оболочка), `PWAInstallContext` (перехват `beforeinstallprompt` для Android/Desktop и модальное окно с инструкцией «На экран Домой» для iOS Safari).

## 2. Структура файлов проекта
```text
D:\Projects\forex-training-life\
├── GEMINI.md                        # Глобальные правила работы (только диск D:, работа через docs/)
├── .gitignore                       # Защита секретов (.env*, docs/private/, ключи)
├── docs/                            # Документация проекта для экономии токенов
│   ├── tz.md                        # Полное техническое задание (7 блоков + Preloader + PWA)
│   ├── architecture.md              # Архитектура, стек и дерево файлов
│   ├── progress.md                  # Чеклист прогресса по этапам ТЗ
│   ├── doc.md                       # Шпаргалка по командам запуска, сборки и деплоя
│   ├── imgs/                        # Исходники логотипа YouTube и графических материалов
│   └── private/                     # Приватные заметки/ключи (в .gitignore!)
├── public/
│   ├── manifest.json                # Манифест PWA (ForexTraining Life / FTL Trading)
│   ├── sw.js                        # Service Worker для кэширования и офлайн-доступа
│   ├── logo.png                     # Официальный логотип с YouTube-канала
│   ├── reviews/                     # Реальные отзывы (text/) и скриншоты сделок/Telegram (screenshots/)
│   └── icons/
│       ├── icon-192x192.png         # Иконка PWA 192x192
│       ├── icon-512x512.png         # Иконка PWA 512x512
│       └── apple-touch-icon.png     # Иконка для iOS Safari (180x180)
└── src/
    ├── config/
    │   ├── navigation.ts            # Единая структура разделов и иконок для Header, Sidebar и Footer
    │   ├── reviewsData.ts           # Данные 4 текстовых отзывов и 6 скриншотов сделок/Telegram
    │   ├── siteConfig.ts            # Единый конфиг: тексты, ссылки, тарифы, видео, showAuthorPhoto: false
    │   └── translations.ts          # Локализация на 4 языка (RU, EN, TR, ES) и базовый список 10 инструментов
    ├── context/
    │   ├── AppSettingsContext.tsx   # Управление языком (RU/EN/TR/ES) и темой (Dark/Light)
    │   └── PWAInstallContext.tsx    # Логика установки PWA (Android/Desktop prompt + iOS Safari модалка)
    ├── components/
    │   ├── ScrollProgressBar.tsx    # Полоса прогресса прокрутки и кнопка возврата наверх
    │   ├── IntroPreloader.tsx       # Полноэкранная видео-заставка Быка и Медведя (16:9 ПК / 9:16 мобильный)
    │   ├── Navbar.tsx               # Sticky Header с Safe Area и slide-over Sidebar фиксированной геометрии
    │   ├── FloatingSectionNav.tsx   # Полупрозрачная боковая панель точек навигации справа (2xl)
    │   ├── AnimatedSectionHeader.tsx# Анимированные заголовки с увеличением слов при прокрутке
    │   ├── AnimatedCounter.tsx      # Универсальный бегунок цифр для всех показателей опыта и таймфреймов
    │   ├── HeroAnimated.tsx         # Первый экран с побуквенной анимацией и 3 CTA кнопками
    │   ├── TradingViewTerminal.tsx  # Лента котировок и интерактивный график TradingView в реальном времени
    │   ├── MarketQuotesPanel.tsx    # Официальный виджет TradingView Market Overview (Forex + Crypto)
    │   ├── MarketStructureVisual.tsx# Видео-модель анализа: Рыночная структура, Ликвидность, Опционы (3 MP4 без звука)
    │   ├── AboutTrader.tsx          # Секция «17+ лет опыта», анимированные счётчики и слот фото автора
    │   ├── EducationSection.tsx     # Маршрут обучения из 5 модулей, треки и практический формат
    │   ├── SignalsSection.tsx       # Терминал превью формата сигнала (BUY/SELL) и блок Копи-трейдинг
    │   ├── ServicesSection.tsx      # Композиция разделов Обучение, Сигналы и Копи-трейдинг
    │   ├── WeeklyReviews.tsx        # Видео-галерея YouTube (@forextraininglife): главный выпуск + 3 миниатюры
    │   ├── ReviewsSection.tsx       # Раздел отзывов (текст, скриншоты, видео, истории учеников)
    │   ├── PricingCards.tsx         # 3 тарифные карточки (скрыты при showPricing: false)
    │   └── Footer.tsx               # Подвал с Safe Area, кнопкой PWA и дисклеймером о рисках
    └── app/
        ├── layout.tsx               # Корневой layout с метаданными, шрифтами и регистрацией PWA
        ├── page.tsx                 # Главная страница, объединяющая все блоки
        ├── globals.css              # Глобальные стили и цветовые переменные (#0B0E14, #00E676 и др.)
        └── api/
            └── youtube/route.ts     # Автоматическая подтяжка свежих видео с YouTube-канала
```
