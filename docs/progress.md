# Прогресс разработки — ForexTraining Life (`D:\Projects\forex-training-life`)

## Выполнено
- [x] **Этапы 1–8. Базовая разработка и первый релиз PWA на GitHub Pages**
  - Создана структура проекта в `D:\Projects\forex-training-life`, настроены `.gitignore`, `docs/`, `GEMINI.md`, иконки PWA с логотипом YouTube `@forextraininglife`, анти-спам `middleware.ts` и SSL/DNS заголовки.

- [x] **Этап 9. Редизайн видео-заставки, живые котировки и две темы**
  - Подключены видео-заставка Быка и Медведя (отдельно `16:9` для ПК и `9:16` для мобильных/PWA) и живой график золота (`hero-chart-bg.mp4`).
  - Добавлены 10 живых котировок (5 Forex + 5 Crypto) со ссылками на TradingView и переключатель тем Dark / Light.

- [x] **Этап 10. 4 языка с флагами, Отзывы, единый живой фон, шрифты и скролл-анимации (`v8`)**
  - **4 языка (`RU`, `EN`, `TR`, `ES`)**: добавлены точные и естественные переводы на турецкий и испанский в `src/config/translations.ts`, обновлены `AppSettingsContext.tsx` и `WeeklyReviews.tsx`.
  - **Выбор языка с флагами (`FlagIcon.tsx` + `Navbar.tsx`)**: в шапке и в мобильном сайдбаре сделана раскрывающаяся вкладка языков, где напротив каждого языка отображается чёткий SVG-флаг страны.
  - **Раздел «Отзывы» (`ReviewsSection.tsx`)**: добавлена вкладка «Отзывы» в навигацию и футер + подготовлена секция со слотами под отзывы участников.
  - **Единый живой видео-фон на всём сайте (`HomeClient.tsx`)**: движущийся график золота закреплён на заднем фоне всей страницы с полупрозрачными стеклянными карточками для Светлой и Тёмной тем.
  - **Современные шрифты и крупный заголовок (`layout.tsx`, `globals.css`, `HeroAnimated.tsx`)**: подключены Google Fonts (`Montserrat`, `Inter`, `JetBrains Mono`), начало сайта открывается крупной современной английской надписью **ForexTraining Life**; устранён горизонтальный сдвиг на мобильных (`overflow-x: clip`, адаптивный `clamp()`).
  - **Органичная прокрутка на ПК (`RevealOnScroll.tsx`, `FloatingSectionNav.tsx`)**: плавное появление секций при скролле и плавающая боковая панель вкладок справа на ПК (`xl`).

- [x] **Этап 11. Визуальная модернизация Luxury FinTech (`v9`)**
  - **Дизайн-система и типографика (`layout.tsx`, `globals.css`)**: подключены `Space Grotesk`, `Manrope`, `Inter`, `JetBrains Mono`; палитра глубокий графит `#07090E`, золото `#D4AF37`, электрический синий `#38BDF8`, зелёный `#00E676`, красный `#FF3D57`; поддержка `prefers-reduced-motion` и `scroll-margin-top`.
  - **Навигация прокрутки (`ScrollProgressBar.tsx`)**: верхняя полоса прогресса скролла и кнопка возврата наверх при сохранении фирменного живого видео-фона (`hero-chart-bg.mp4`) и видео-заставки Быка и Медведя (`IntroPreloader.tsx`: `16:9` и `9:16`).
  - **Главный экран и реальные котировки (`HeroAnimated.tsx`, `MarketQuotesPanel.tsx`)**: 3 CTA-кнопки («Обучение», «Торговые сигналы», «Копи-трейдинг»); честные данные Binance + Frankfurter/ExchangeRate с SVG-спарклайнами и явной индикацией статуса свежести/задержки без случайных фейковых тиков.
  - **Об авторе, Обучение, Сигналы, Копи-трейдинг (`MarketStructureVisual.tsx`, `AboutTrader.tsx`, `EducationSection.tsx`, `SignalsSection.tsx`)**: интерактивная схема рыночной структуры/ликвидности/опционов, анимированные счётчики, визуальный маршрут обучения из 5 модулей, терминал-превью формата сигнала (`BUY`/`SELL`) и блок «Копи-трейдинг».
  - **YouTube галерея и Отзывы (`WeeklyReviews.tsx`, `ReviewsSection.tsx`)**: крупная карточка последнего выпуска + 3 миниатюры с авто-синхронизацией; 4 честных формата отзывов (текст, скриншоты, видео, истории учеников).
  - **Мобильная PWA Safe Area и единая мультиязычность (`Navbar.tsx`, `FloatingSectionNav.tsx`, `Footer.tsx`, `manifest.json`, `sw.js`)**: безопасные отступы `env(safe-area-inset-*)` для Dynamic Island/челки и нижней панели, фиксированная геометрия Sidebar на всех 4 языках, компактный значок PWA.


- [x] **Этап 12. Видео-модель анализа, история Павла, робот-советник и скролл-анимация (`v10`)**
  - **Визуальная модель анализа (`MarketStructureVisual.tsx`)**: добавлены 3 видео без звука (`analysis-structure.mp4`, `analysis-liquidity.mp4`, `analysis-options.mp4`), проигрываются поочерёдно и по клику на вкладки.
  - **Полупрозрачное меню справа и скролл-анимация (`FloatingSectionNav.tsx`, `AnimatedSectionHeader.tsx`, `RevealOnScroll.tsx`, `HomeClient.tsx`)**: правое меню стало тонкой полупрозрачной полосой, видео-фон с прослойкой виден на всей странице, заголовки и модули плавно увеличиваются и открываются при прокрутке.
  - **История Павла, продукты и личный Telegram (`translations.ts`, `siteConfig.ts`, `AboutTrader.tsx`, `EducationSection.tsx`, `SignalsSection.tsx`)**: добавлена история с 2008 года (экономический факультет РГУ), курс для новичков, индикатор (6+ лет), робот на `H4`/`H1` с трейлинг-SL, безубытком и работой 24/7 для любого депозита; для обучения и копитрейдинга подключён личный Telegram `@EminForexTrainingLife`, для канала и сигналов сохранён `@InfoForexTrainingLife`.

- [x] **Этап 13. История сообщества трейдеров, живые графики TradingView и Копи-трейдинг `@kealem777` (`v11`)**
  - **История сообщества без привязки к имени (`translations.ts`, `AboutTrader.tsx`, `EducationSection.tsx`, `SignalsSection.tsx`)**: полностью убрано имя Павел, переписана история на 4 языках (RU, EN, TR, ES) о команде трейдеров-практиков, прошедших тернистый путь и объединивших опыт для обучения комьюнити и создания совместного индикатора для копи-трейдинга.
  - **Живые графики и котировки TradingView (`TradingViewTerminal.tsx`, `MarketQuotesPanel.tsx`, `HomeClient.tsx`)**: добавлена лента котировок TradingView Ticker Tape в реальном времени и интерактивный график TradingView Advanced Chart с быстрым выбором всех 10 инструментов (5 Forex + 5 Crypto) и синхронизацией с темой и языком сайта.
  - **Копи-трейдинг Telegram `@kealem777` (`siteConfig.ts`, `SignalsSection.tsx`, `Footer.tsx`)**: подключена ссылка `https://t.me/kealem777` для подключения к копи-трейдингу.

- [x] **Этап 14. Официальные живые котировки TradingView в правом блоке Hero (`v12`)**
  - Заменён кастомный опрос курсов в `MarketQuotesPanel.tsx` на официальный виджет реального времени **TradingView Market Overview** (`embed-widget-market-overview.js`) с вкладками `Все (10)`, `Forex (5)`, `Crypto (5)`, синхронизацией темы и языка, без статусов задержки/загрузки и с быстрым переключением на интерактивный график `#live-chart`.


- [x] **Этап 15. Ребрендинг «Канал и сообщество», история учителя и учеников, очистка ликвидности и бегунок цифр (`v13`)**
  - **Убрано слово «Академия»** во всех языках (`RU`, `EN`, `TR`, `ES`) и конфиге (`siteConfig.ts`, `translations.ts`) — заменено на **Forex & Crypto канал** и **сообщество людей, неравнодушных к трейдингу**; бренд **ForexTraining Life** сохранён в чистом виде, все виджеты TradingView (`v12`) и ссылка `@kealem777` сохранены.
  - **Очистка формулировок о ликвидности**: удалены упоминания «зона/уровни ликвидности» из описания проекта и 2-го блока обучения на всех 4 языках (с сохранением вкладки `Ликвидность` для видео `48.03`).
  - **История создания индикатора (6+ лет)** в разделах «О нас» и «Копи-трейдинг» на 4 языках: благодаря нашему учителю, организовавшему данное сообщество, и ученикам, которые достигли высот в трейдинге и продолжили работать вместе, был создан индикатор, торгующий более 6 лет с положительной статистикой.
  - **Универсальный бегунок цифр (`AnimatedCounter.tsx`)**: анимированы все числовые показатели опыта (`17+`, `6+ лет`, `H4 & H1`, `24/7`) при появлении в кадре (`AboutTrader.tsx`, `SignalsSection.tsx`, `HeroAnimated.tsx`, `MarketStructureVisual.tsx`).
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v13`.


- [x] **Этап 16. Фирменный теглайн на английском, реальные отзывы и галерея скриншотов (`v14`)**
  - **Фиксация бренда `Forex & Crypto Channel • Trading Community & Signals`**: строка и подпись `Forex & Crypto Channel` в шапке (`Navbar.tsx`), заставке (`IntroPreloader.tsx`) и на первом экране (`HeroAnimated.tsx`) зафиксированы на английском без перевода на всех 4 языках (`RU`, `EN`, `TR`, `ES`).
  - **Раздел «Отзывы» (`ReviewsSection.tsx`, `src/config/reviewsData.ts`, `public/reviews/`)**:
    - Во вкладку **«Текстовые отзывы»** добавлены 4 реальных отзыва (Виталий, Владимир, Ольга, Ярослав) с локализованными аннотациями.
    - Во вкладку **«Скриншоты»** добавлены 6 реальных скриншотов сделок (`XAUUSD`, `EURUSD`, `USDCHF`) и чатов Telegram (`INTRA DAY TRADING`, `СТРИМЫ / NFP`).
    - Добавлен полноэкранный **Lightbox** для просмотра отзывов и скриншотов с навигацией стрелками и с учётом `Safe Area`.
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v14`.

- [x] **Этап 17. Модальные вкладки отзывов, Instagram, история с 2020 года, 7 модулей обучения, «Наши продукты» и подсветка меню (`v15`)**
  - **Отзывы и разборы (`ReviewsSection.tsx`, `reviewsData.ts`, `translations.ts`)**: удалены 4 сгенерированные картинки из `public/reviews/text/*`, оставлены 6 реальных скриншотов сделок и переписок из Telegram; нажатие на любую из 4 вкладок открывает отдельное модальное окно с переключением категорий и Lightbox.
  - **Instagram (`siteConfig.ts`, `Navbar.tsx`, `Footer.tsx`)**: подключена ссылка `https://www.instagram.com/eminalischev?bqrl=MTl1djF2ZDA0Z3d0` (`@eminalischev`) в шапке, мобильном Sidebar и подвале.
  - **История проекта с 2020 года и опыт учителя (`translations.ts`, `siteConfig.ts`, `AboutTrader.tsx`)**: добавлена полная вычитанная 9-абзацная история с 2020 года на 4 языках (`RU`, `EN`, `TR`, `ES`), визуальная модель сделана sticky при прокрутке на ПК, метрики в Hero и «О нас» обновлены на «17+ лет опыта учителя» (для индикатора сохранено «6+»).
  - **Раздел обучения (`EducationSection.tsx`, `translations.ts`, `siteConfig.ts`)**: добавлено описание для новичков и опытных трейдеров, обновлён маршрут из 7 модулей (`01 → 07`: структура, опционы CME, риск-менеджмент и психология, фундаментальный анализ, Smart Money, Price Action, уровни поддержки/сопротивления), убраны блоки «Для начинающих» и «Для опытных», оставлен блок «Формат практических занятий».
  - **Подсветка меню и окно «Наши продукты» (`Navbar.tsx`, `FloatingSectionNav.tsx`, `Footer.tsx`, `HomeClient.tsx`, `ProductsModal.tsx`, `navigation.ts`)**: в шапке, мобильном Sidebar и правой полоске выделены «Сигналы» (зелёный) и «Копи-трейдинг» (синий); добавлена вкладка «Наши продукты» с модальным окном для `ForexTraining Life Indicator`, `VitaNext AI TradeBot` и кликабельной карточкой калькулятора лота `TradeSize` (`https://arkanumsport-create.github.io/tradesize/`).
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v15`.

- [x] **Этап 18. Уточнение открытого инфо-канала и закрытого канала сигналов (`v16`)**
  - **Вкладка «Сигналы» (`SignalsSection.tsx`, `translations.ts`)**: на всех 4 языках (`RU`, `EN`, `TR`, `ES`) прописано, что `@InfoForexTrainingLife` — открытый информационный канал с направлениями основных инструментов внутри дня, а точные торговые сигналы, рекомендации и детальный обзор от наставника доступны в закрытом Telegram-канале (переход туда оформлен через общую единую ссылку на `@InfoForexTrainingLife`).
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v16`.

- [x] **Этап 19. Фикс шапки без вкладки «Отзывы», фирменные логотипы продуктов и VitaNeX Digital Studio (`v17`)**
  - **Навигация (`src/config/navigation.ts`)**: убрана вкладка «Отзывы» из верхнего меню, бокового Sidebar, правой полоски и нижнего меню (секция `<ReviewsSection />` оставлена на странице при прокрутке) — вкладка «Контакты» больше не заезжает под переключатель языков.
  - **Логотипы и авторство в окне «Наши продукты» (`ProductsModal.tsx`, `translations.ts`, `public/logos/`)**:
    - Индикатор `ForexTraining Life Indicator` получил логотип сайта `/logo.png`.
    - Калькулятор лота `TradeSize` получил логотип `/logos/tradesize-logo.webp` и подпись с двумя мини-логотипами: *«Разработка VitaNeX Digital Studio специально для ForexTraining Life»*.
    - Внизу модального окна «Наши продукты» добавлена строка *«Разработка VitaNeX Digital Studio»* с мини-логотипом `/logos/vitanex-studio.jpg`.
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v17`.

- [x] **Этап 20. 3D-эмблема AI-робота VitaNext AI TradeBot и уточнение опыта учителя (`v18`)**
  - **Hero (`translations.ts`)**: карточка «Опыт учителя» на всех 4 языках обновлена на *«17+ лет реальной торговли. Индикатор 6+ лет»*.
  - **Окно «Наши продукты» (`ProductsModal.tsx`, `public/logos/`)**: сгенерирована и подключена 3D-эмблема лица AI-робота для `VitaNext AI TradeBot`.
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v18`.

- [x] **Этап 21. Привязка домена `forextraininglife.pro` и полное SEO для Google / Яндекс / Bing (`v19`)**
  - **Custom Domain (`public/CNAME`, `siteConfig.ts`, `manifest.json`)**: добавлен `CNAME` (`forextraininglife.pro`), сайт собран без префикса подкорня (`NEXT_PUBLIC_BASE_PATH=""`), `siteConfig.url` и манифест PWA переведены на `https://forextraininglife.pro`.
  - **Поисковая оптимизация (`robots.txt`, `sitemap.xml`, `layout.tsx`)**: прописаны правила для `Googlebot`, `Yandex` (`Clean-param`), `Bingbot`, `DuckDuckBot`, `Applebot`, `TelegramBot`, карта сайта `sitemap.xml` с мультиязычными тегами `hreflang`, `canonical`, `keywords`, `OpenGraph`, `Twitter Card` и микроразметка `JSON-LD` (`Organization` + `WebSite`).
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v19`.

- [x] **Этап 22. Реальные отзывы из Instagram (`v20`) и кнопка «Торговля в реальном времени» (`v21–v22`)**
  - **Отзывы (`v20`)**: во вкладку текстовых отзывов добавлены 9 реальных отзывов из Instagram Highlights (`ig-review-01..09.jpg`).
  - **Копи-трейдинг (`SignalsSection.tsx`, `CopyTradingLiveModal.tsx`, `translations.ts`, `siteConfig.ts`)**: под кнопкой «Подключиться к копи-трейдингу (@kealem777)» добавлена зелёная кнопка **«Торговля в реальном времени»** и чистое модальное окно («Скоро появится официальная статистика») с поддержкой `copyTradingWidgetUrl`.
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v22`.

- [x] **Этап 23. Экономический календарь (`v23–v24`): иконка быка, кликабельные новости и отступ от шапки**
  - **`v23`**: добавлен [EconomicCalendarModal.tsx](file:///D:/Projects/forex-training-life/src/components/EconomicCalendarModal.tsx), вкладка калькулятора лота и 6 акций США в [MarketQuotesPanel.tsx](file:///D:/Projects/forex-training-life/src/components/MarketQuotesPanel.tsx).
  - **`v24` (`EconomicCalendarModal.tsx`, `public/icons/bull-head.png`, `translations.ts`)**:
    - заменена иконка важности на очищенный силуэт головы быка (`public/icons/bull-head.png`) в фильтрах, таблице событий и легенде (3/2/1 бык);
    - окно календаря вынесено в `createPortal(..., document.body)` (`z-[200]`) и сдвинуто ниже с верхним отступом, чтобы никогда не уходило под верхнюю панель навигации;
    - подключена живая лента событий (`biquote.io/api/calendar`) с кликабельными ссылками на источник/новости для каждой строки + резервная вкладка TradingView-виджета.
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v24`.

- [x] **Этап 24. Живой верифицированный виджет статистики Myfxbook в разделе «Копи-трейдинг» (`v25`)**
  - Подключён официальный виджет `Verified by Myfxbook` (`VitaNex AItradeBot v5.05`, счёт `#12387123`, `widgets.myfxbook.com/widgets/12387123/large.jpg`) в `src/config/siteConfig.ts` — отображаются только `Gain`, `Drawdown`, `Daily`, `Monthly`, кривая `Gain/Equity`, время обновления и печать `Verified by Myfxbook` (**без** слова «Демо», брокера, номера счёта и внешних ссылок на `myfxbook.com`).
  - Обновлён [CopyTradingLiveModal.tsx](file:///D:/Projects/forex-training-life/src/components/CopyTradingLiveModal.tsx): рендер через `createPortal(..., document.body)` (`z-[200]`), кнопка ручного обновления с cache-bust, две плашки верификации, 3 ключевых правила стратегии и чипы 13 активных пар `H1`.
  - В [SignalsSection.tsx](file:///D:/Projects/forex-training-life/src/components/SignalsSection.tsx) (`#copy-trading`) встроен живой баннер мониторинга с превью графика и кнопкой открытия полного окна; добавлены переводы на 4 языка (`RU`, `EN`, `TR`, `ES`).
  - **Кэш PWA**: `public/sw.js` обновлён до `ftl-trading-pwa-v25`.

- [x] **Этап 25. Фикс 404 виджета и редизайн мониторинга в тёмной теме (`v25.1–v26`)**
  - **`v25.1`**: убран параметр `?t=...` со ссылки `widgets.myfxbook.com/widgets/12387123/large.jpg` (вызывал HTTP 404), добавлен fallback с кнопкой обновления в [CopyTradingLiveModal.tsx](file:///D:/Projects/forex-training-life/src/components/CopyTradingLiveModal.tsx), кэш `ftl-trading-pwa-v26`.
  - **`v26`**:
    - убрана встроенная карточка-баннер мониторинга из `#copy-trading` в [SignalsSection.tsx](file:///D:/Projects/forex-training-life/src/components/SignalsSection.tsx) — оставлена только зелёная кнопка «Торговля в реальном времени» под кнопкой Telegram `@kealem777`;
    - добавлен `copyTradingAccountId` (`12387123`) в [siteConfig.ts](file:///D:/Projects/forex-training-life/src/config/siteConfig.ts) и локализация вкладок `tabGain` / `tabProfit` / `tabSummary` на 4 языках (`RU`, `EN`, `TR`, `ES`) в [translations.ts](file:///D:/Projects/forex-training-life/src/config/translations.ts);
    - [CopyTradingLiveModal.tsx](file:///D:/Projects/forex-training-life/src/components/CopyTradingLiveModal.tsx) обновлён на чёткий тёмный терминальный виджет Myfxbook (`custom-widget` `760×340` с белым текстом на тёмно-синем фоне, без фильтров) и 3 вкладки («Доходность %», «Прибыль $», «Сводка» с аккуратным обрезанием серой шапки и тёмным стилем);
    - кэш PWA обновлён до `ftl-trading-pwa-v27`.

- [x] **Этап 26. Перенос виджета Myfxbook на новый счёт Forex4you и актуализация 10 пар (`v27`)**
  - В [siteConfig.ts](file:///D:/Projects/forex-training-life/src/config/siteConfig.ts) `copyTradingAccountId` и `copyTradingWidgetUrl` переключены с `12387123` на **`12390454`** (`VitaNex AItradeBot v5.05`, Myfxbook EA).
  - В [CopyTradingLiveModal.tsx](file:///D:/Projects/forex-training-life/src/components/CopyTradingLiveModal.tsx) список активных инструментов обновлён до 10 рабочих пар (убраны `EURJPY`, `CHFJPY`, `AUDJPY`).
  - В [translations.ts](file:///D:/Projects/forex-training-life/src/config/translations.ts) подпись `pairsLabel` обновлена на `10` пар во всех 4 локалях (`RU`, `EN`, `TR`, `ES`).
  - Кэш PWA обновлён до `ftl-trading-pwa-v28`.

- [x] **Этап 27. Собственный независимый живой график статистики (`v28`)**
  - Создан публичный репозиторий-лента `arkanumsport-create/vitanex-live-stats` с одним файлом `stats.json` (обновляется каждые 5 мин напрямую с VPS через `VitaNex_StatsPublisher v1.00` + `VitaNex_Stats_Sync`, без слова «Демо», брокера, номера счёта и ограничений Myfxbook).
  - В [siteConfig.ts](file:///D:/Projects/forex-training-life/src/config/siteConfig.ts) добавлен `copyTradingStatsUrl`.
  - [CopyTradingLiveModal.tsx](file:///D:/Projects/forex-training-life/src/components/CopyTradingLiveModal.tsx) полностью переписан на интерактивный тёмный терминал с 4 карточками KPI (`Доходность`, `За месяц`, `Макс. просадка`, `Сделки`), SVG-графиками с hover-тултипом (`Доходность %`, `Прибыль $`) и таблицей закрытых сделок (`Сделки`).
  - В [translations.ts](file:///D:/Projects/forex-training-life/src/config/translations.ts) обновлены все 4 локали (`RU`, `EN`, `TR`, `ES`); кэш PWA обновлён до `ftl-trading-pwa-v29`.

- [x] **Этап 28. Прямая авто-синхронизация YouTube и устойчивые котировки (`v29`, `SW v30`)**
  - В VPS `C:\Tools\vitanex-stats-sync\sync-stats.ps1` добавлен независимый non-fatal парсинг YouTube RSS (`@forextraininglife`) с выгрузкой `youtube.json` в `arkanumsport-create/vitanex-live-stats` каждые 5 минут (при новом видео пушит сразу, не мешает `stats.json`).
  - В [siteConfig.ts](file:///D:/Projects/forex-training-life/src/config/siteConfig.ts) добавлен `socials.youtube.feedUrl` и обновлены 4 стартовых видео (`EjBm68Vs5yU`, `zp3I9Ni66VA`, `vW2ArsFfVO0`, `KTVLO77ZBJo`).
  - В [WeeklyReviews.tsx](file:///D:/Projects/forex-training-life/src/components/WeeklyReviews.tsx) удалён зависавший `api.allorigins.win`, добавлен `fetchWithTimeout` (`5s`), парсер Shorts/обычных ссылок `extractYouTubeId`, 3-уровневая схема (`youtube.json` -> `rss2json` -> `codetabs`), обновление при `online`/`visibilitychange` и реактивная локализация заголовков при смене языка.
  - В [MarketQuotesPanel.tsx](file:///D:/Projects/forex-training-life/src/components/MarketQuotesPanel.tsx) и [TradingViewTerminal.tsx](file:///D:/Projects/forex-training-life/src/components/TradingViewTerminal.tsx) добавлено авто-переподключение виджетов TradingView при восстановлении сети / возврате на вкладку (`>= 2 мин`) + кнопка ручного обновления в шапке панели котировок.
  - В [sw.js](file:///D:/Projects/forex-training-life/public/sw.js) кэш обновлён до `ftl-trading-pwa-v30`, добавлен полный обход внешних доменов (`url.origin !== self.location.origin`) и `Network-First` для HTML-навигации.