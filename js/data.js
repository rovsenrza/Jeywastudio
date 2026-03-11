// ============================================================
// data.js — Jeywa Studio: все данные (kwork + dashboard)
// Источник: https://kwork.ru/website-development/33045699/
//           https://kwork.ru/user/jr_solutions
// ============================================================

const STUDIO = {
  name: "Jeywa Studio",
  slogan: "Лучшие бизнес-решения — у нас",
  logo: "img/logo.png",
  colors: { accent: "#f29f01", white: "#ffffff", dark: "#0a0a0f" },
};

// ---------- Профиль / Доверие ----------
const PROFILE = {
  name: "Jeywa Studio",
  title: "Ведущий разработчик · IT-студия полного цикла",
  experience: "8 лет",
  bio: "Работаем в крупнейших IT-компаниях и параллельно развиваем собственную студию. Более 100 реализованных веб-проектов — от лендингов до сложных корпоративных порталов. Ваш сайт — лицо вашей компании, и мы делаем его безупречным.",
  source: "https://kwork.ru/user/jr_solutions",
};

const TRUST_STATS = [
  { label: "Рейтинг",       value: "5.0",  suffix: "/ 5",   icon: "⭐" },
  { label: "Заказов",        value: "187",  suffix: "+",     icon: "📦" },
  { label: "Отзывов",        value: "160",  suffix: "",      icon: "💬" },
  { label: "Положительных",  value: "100",  suffix: "%",     icon: "✅" },
  { label: "В срок",         value: "99",   suffix: "%",     icon: "⏱️" },
  { label: "Повторных",      value: "43",   suffix: "%",     icon: "🔄" },
  { label: "Портфолио",      value: "61",   suffix: "+",     icon: "🖼️" },
  { label: "Опыт",           value: "8",    suffix: " лет",  icon: "🏆" },
];

// ---------- Услуги ----------
const SERVICES = [
  {
    title: "Лендинги",
    desc: "Продающие страницы с высокой конверсией, адаптивным дизайном и SEO-оптимизацией.",
    icon: "🚀",
  },
  {
    title: "Корпоративные сайты",
    desc: "Многостраничные решения с CMS, админ-панелью и полной настройкой под бизнес-процессы.",
    icon: "🏢",
  },
  {
    title: "Интернет-магазины",
    desc: "E-commerce проекты с каталогом, корзиной, оплатой и интеграцией доставки.",
    icon: "🛒",
  },
  {
    title: "UI/UX Дизайн",
    desc: "Проектируем интерфейсы, которые конвертируют: wireframes, прототипы, дизайн-системы.",
    icon: "🎨",
  },
  {
    title: "SEO и Оптимизация",
    desc: "Техническая SEO-оптимизация, скорость загрузки, Core Web Vitals, schema-разметка.",
    icon: "📈",
  },
  {
    title: "Поддержка и развитие",
    desc: "Техническая поддержка, доработки, обновления и мониторинг после запуска.",
    icon: "🔧",
  },
];

// ---------- Пакеты / Тарифы (kwork) ----------
const PACKAGES = [
  {
    id: "economy",
    name: "Эконом",
    shortDescription: "Лендинг или одностраничный сайт",
    price: "25 000",
    currency: "₽",
    delivery: "5 дней",
    popular: false,
    features: [
      { text: "Адаптивный сайт",         included: true },
      { text: "Настройка хостинга",      included: true },
      { text: "SEO-оптимизация",         included: true },
      { text: "Форма обратной связи",    included: true },
      { text: "Подбор изображений",      included: true },
      { text: "Наполнение контентом",    included: true },
      { text: "Безлимит правок",         included: true },
      { text: "Тех. поддержка",          included: true },
      { text: "Админ-панель",            included: false },
      { text: "Видео-инструкция",        included: false },
      { text: "Онлайн-консультант",      included: false },
    ],
  },
  {
    id: "standard",
    name: "Стандарт",
    shortDescription: "Лендинг или многостраничный сайт (до 3 страниц)",
    price: "40 000",
    currency: "₽",
    delivery: "8–10 дней",
    popular: true,
    features: [
      { text: "Адаптивный сайт",         included: true },
      { text: "Настройка хостинга",      included: true },
      { text: "SEO-оптимизация",         included: true },
      { text: "Форма обратной связи",    included: true },
      { text: "Подбор изображений",      included: true },
      { text: "Наполнение контентом",    included: true },
      { text: "Безлимит правок",         included: true },
      { text: "Тех. поддержка",          included: true },
      { text: "Админ-панель",            included: true },
      { text: "Видео-инструкция",        included: true },
      { text: "Онлайн-консультант",      included: false },
    ],
  },
  {
    id: "business",
    name: "Бизнес",
    shortDescription: "Полноценный сайт (количество страниц обсуждается с клиентом до оформления заказа)",
    price: "75 000",
    currency: "₽",
    delivery: "14 дней",
    popular: false,
    features: [
      { text: "Адаптивный сайт",         included: true },
      { text: "Настройка хостинга",      included: true },
      { text: "SEO-оптимизация",         included: true },
      { text: "Форма обратной связи",    included: true },
      { text: "Подбор изображений",      included: true },
      { text: "Наполнение контентом",    included: true },
      { text: "Безлимит правок",         included: true },
      { text: "Тех. поддержка",          included: true },
      { text: "Админ-панель",            included: true },
      { text: "Видео-инструкция",        included: true },
      { text: "Онлайн-консультант",      included: true },
    ],
  },
];

// ---------- Портфолио / Кейсы ----------
const PORTFOLIO = [
  {
    title: "Flyblast",
    category: "Туристический сайт",
    desc: "Многоязычный сайт туристической компании с акцентом на визуал.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.44.44 PM.png",
    url: "https://flyblast.panel.az",
    size: "md",
  },
  {
    title: "Serenity Media",
    category: "Корпоративный сайт",
    desc: "Темный премиум-лендинг с сильной типографикой.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.44.58 PM.png",
    url: "https://serenitymedia.ru",
    size: "md",
  },
  {
    title: "LAOCAR",
    category: "Автопрокат",
    desc: "Сайт аренды авто с категорийным каталогом.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.45.13 PM.png",
    url: "https://laocar.by",
    size: "sm",
  },
  {
    title: "Simcards Store",
    category: "Интернет-магазин",
    desc: "Витрина тарифов и услуг с высокой читаемостью оффера.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.45.30 PM.png",
    url: "https://simcards.store",
    size: "md",
  },
  {
    title: "EDA",
    category: "Недвижимость",
    desc: "Сайт управления коммерческой недвижимостью.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.45.41 PM.png",
    url: "https://gaseda.ru",
    size: "md",
  },
  {
    title: "CITOMED",
    category: "Медицинский сайт",
    desc: "Корпоративный сайт клиники с информационной структурой.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.47.27 PM.png",
    url: "https://citomed.az",
    size: "sm",
  },
  {
    title: "SISO Travel Group",
    category: "Туристический сайт",
    desc: "Туристическая витрина с поиском туров и направлениями.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.47.44 PM.png",
    url: "https://sisotravel.com",
    size: "md",
  },
  {
    title: "Sophiss",
    category: "Интернет-магазин",
    desc: "E-commerce витрина косметики с карточками товаров.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.47.59 PM.png",
    url: "https://sophiss.az",
    size: "sm",
  },
  {
    title: "Airstore",
    category: "Магазин техники",
    desc: "Минималистичный промо-сайт магазина техники.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.48.10 PM.png",
    url: "https://airstore.by",
    size: "md",
  },
  {
    title: "ERZ",
    category: "Каталог мебели",
    desc: "Каталог офисной мебели с быстрой навигацией по категориям.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.48.33 PM.png",
    url: "https://erzofismebel.az",
    size: "sm",
  },
  {
    title: "Teker Alemi",
    category: "Автотовары",
    desc: "Интернет-магазин шин и автомобильных категорий.",
    image: "img/Screenshot 2026-03-06 at 12.44.00 AM.png",
    url: "https://tekeralemi.az",
    size: "md",
  },
  {
    title: "Доступная медицина",
    category: "Медицинский сайт",
    desc: "Сайт клиники с акцентом на запись и консультацию.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.50.15 PM.png",
    url: "https://dostup-med.ru",
    size: "sm",
  },
  {
    title: "Жизнь в кабине",
    category: "Ивент-сайт",
    desc: "Промо-сайт фестиваля с CTA-блоками и медиа.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.50.23 PM.png",
    url: "https://vkabine.com",
    size: "sm",
  },
  {
    title: "Reynolds",
    category: "Корпоративный сайт",
    desc: "Современный сайт компании с акцентом на продуктовую подачу.",
    image: "img/portfolio/Screenshot 2026-03-04 at 7.56.54 PM.png",
    url: "https://reynolds.az",
    size: "sm",
  },
];

// ---------- Процесс ----------
const PROCESS = [
  { step: "01", title: "Бриф и аналитика",   desc: "Собираем требования, анализируем нишу и конкурентов, определяем цели." },
  { step: "02", title: "Прототип и дизайн",   desc: "Создаём wireframe и визуальный макет с утверждением каждого этапа." },
  { step: "03", title: "Разработка",          desc: "Верстаем адаптивный код, подключаем CMS, формы и интеграции." },
  { step: "04", title: "Тестирование",        desc: "Проверяем на всех устройствах, оптимизируем скорость и SEO." },
  { step: "05", title: "Запуск и поддержка",  desc: "Деплоим на хостинг, настраиваем аналитику и оказываем поддержку." },
];

// ---------- FAQ ----------
const FAQ = [
  {
    q: "Сколько стоит создание сайта?",
    a: "Стоимость зависит от сложности проекта. Лендинг — от 25 000 ₽, многостраничный сайт — от 40 000 ₽, сложные проекты — от 75 000 ₽. Точную стоимость определяем после обсуждения задачи.",
  },
  {
    q: "Какие сроки разработки?",
    a: "Лендинг — 5 рабочих дней, стандартный сайт — 8–10 дней, бизнес-проект — до 14 дней. Сроки фиксируются в договоре.",
  },
  {
    q: "Можно ли вносить правки в процессе?",
    a: "Да, во всех тарифах предусмотрено неограниченное количество правок до полного согласования результата.",
  },
  {
    q: "Какие технологии используете?",
    a: "HTML5, CSS3, JavaScript, PHP, MySQL, CMS-системы. Для каждого проекта подбираем оптимальный стек.",
  },
  {
    q: "Есть ли гарантия и поддержка?",
    a: "После запуска оказываем техническую поддержку, помогаем с доработками и обновлениями. Гарантия на работоспособность — 12 месяцев.",
  },
  {
    q: "Работаете ли с зарубежными клиентами?",
    a: "Да, работаем удалённо с клиентами из любой страны. Оплата через безопасную сделку на платформе.",
  },
];

// ---------- Отзывы ----------
const REVIEWS = [
  { author: "Алексей М.",   role: "CEO, TechStart",     text: "Отличная работа! Сайт запустили за 4 дня, конверсия выросла в 2 раза. Рекомендую!", rating: 5 },
  { author: "Мария К.",     role: "Маркетолог, RetailPro", text: "Профессиональный подход, качественный дизайн. Всё сделано точно по ТЗ и в срок.", rating: 5 },
  { author: "Дмитрий В.",   role: "Основатель, MedClinic", text: "Третий проект с этой командой. Лучшие в своём деле — надёжно и красиво.", rating: 5 },
  { author: "Ольга С.",     role: "Директор, EduPlatform", text: "Сложный проект с LMS, но ребята справились на отлично. Поддержка — супер!", rating: 5 },
];

// ---------- Dashboard / KPI ----------
const KPI_CARDS = [
  { label: "Лиды / месяц",   value: "340",   change: "+18%", trend: "up" },
  { label: "CR (конверсия)",  value: "4.8",   change: "+0.6%", trend: "up", suffix: "%" },
  { label: "CAC",             value: "1 200", change: "−12%", trend: "down", suffix: " ₽" },
  { label: "ROI",             value: "320",   change: "+25%", trend: "up", suffix: "%" },
  { label: "Срок запуска",    value: "7",     change: "−2 дн.", trend: "down", suffix: " дн." },
  { label: "NPS",             value: "92",    change: "+5",  trend: "up", suffix: "" },
];

// ---------- Данные графиков ----------
const CHART_DATA = {
  weekly: {
    line: {
      labels: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      datasets: [
        { label: "Трафик", data: [120, 190, 170, 220, 280, 250, 310], color: "#f29f01" },
        { label: "Лиды",   data: [30, 45, 38, 55, 72, 60, 85],       color: "#4facfe" },
      ],
    },
    bar: {
      labels: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      data: [12, 19, 15, 22, 28, 18, 32],
    },
    donut: {
      labels: ["Лендинги", "Корп. сайты", "Магазины", "Дизайн", "SEO", "Поддержка"],
      data: [35, 25, 15, 12, 8, 5],
      colors: ["#f29f01", "#4facfe", "#43e97b", "#fa709a", "#667eea", "#ff6b35"],
    },
  },
  monthly: {
    line: {
      labels: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
      datasets: [
        { label: "Трафик", data: [800, 950, 1100, 1300, 1450, 1600, 1800, 2000, 2200, 2500, 2800, 3100], color: "#f29f01" },
        { label: "Лиды",   data: [200, 240, 280, 320, 360, 400, 440, 490, 540, 600, 660, 730],           color: "#4facfe" },
      ],
    },
    bar: {
      labels: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
      data: [45, 55, 62, 70, 78, 85, 92, 100, 110, 120, 132, 145],
    },
    donut: {
      labels: ["Лендинги", "Корп. сайты", "Магазины", "Дизайн", "SEO", "Поддержка"],
      data: [40, 22, 18, 10, 6, 4],
      colors: ["#f29f01", "#4facfe", "#43e97b", "#fa709a", "#667eea", "#ff6b35"],
    },
  },
  yearly: {
    line: {
      labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      datasets: [
        { label: "Проекты",  data: [12, 25, 38, 55, 72, 98, 130, 187],     color: "#f29f01" },
        { label: "Клиенты",  data: [8, 18, 28, 40, 55, 75, 100, 140],      color: "#4facfe" },
      ],
    },
    bar: {
      labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      data: [120, 280, 450, 700, 950, 1400, 2000, 2800],
    },
    donut: {
      labels: ["Лендинги", "Корп. сайты", "Магазины", "Дизайн", "SEO", "Поддержка"],
      data: [38, 24, 16, 11, 7, 4],
      colors: ["#f29f01", "#4facfe", "#43e97b", "#fa709a", "#667eea", "#ff6b35"],
    },
  },
};
