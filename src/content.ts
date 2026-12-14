export type Lang = "en" | "ru";

export const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  mail: "mailto:myaaq@yandex.ru",
  repo: "https://github.com/0x04A1A430/xudca",
  remnawave: "https://github.com/0x04A1A430/remnawave-bot",
  konduktor: "https://github.com/0x04A1A430/konduktor",
  smartpins: "https://github.com/0x04A1A430/SmartPins",
  music: "https://github.com/0x04A1A430/export-ya.music",
  heroku: "https://github.com/0x04A1A430/Heroku",
  storage: "https://github.com/0x04A1A430/storage",
  avatar: "https://github.com/0x04A1A430.png?size=80",
};

export type Project = {
  slug: string;
  name: string;
  href: string;
  year: string;
  stack: string[];
  summary: Record<Lang, string>;
  detail: Record<Lang, string>;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "x1lagent",
    name: "x1lagent",
    href: LINKS.remnawave,
    year: "2026",
    stack: ["Python 3.14", "aiogram 3", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    featured: true,
    summary: {
      en: "Telegram bot that sells and runs VPN subscriptions on top of the Remnawave panel.",
      ru: "Telegram-бот, который продаёт и обслуживает VPN-подписки поверх панели Remnawave.",
    },
    detail: {
      en: "User cabinet, 15+ payment systems, referral program and promo codes — the whole commercial loop lives in the chat. Async SQLAlchemy over PostgreSQL with Alembic migrations, Redis for state, FastAPI for webhooks, everything shipped as a docker-compose stack with the bot's own database.",
      ru: "Кабинет пользователя, 15+ платёжных систем, реферальная программа и промокоды — весь коммерческий цикл живёт в чате. Async SQLAlchemy поверх PostgreSQL с миграциями Alembic, Redis для состояния, FastAPI под вебхуки, всё собирается docker-compose вместе с собственной базой бота.",
    },
  },
  {
    slug: "konduktor",
    name: "konduktor",
    href: LINKS.konduktor,
    year: "2026",
    stack: ["Swift", "SwiftUI", "MapKit", "WidgetKit"],
    featured: true,
    summary: {
      en: "Journey. — an iOS app for train car attendants: current trip, countdown to the next station, delay and the route on a real map.",
      ru: "Journey. — iOS-приложение для проводника вагона: текущий рейс, отсчёт до ближайшей станции, отставание и маршрут на настоящей карте.",
    },
    detail: {
      en: "Countdown to the nearest arrival or departure, delay by hand or estimated from GPS, the whole route on OpenStreetMap tracks, carriage acceptance and handover, trip history and notifications. Works offline — the timetable lives on the device. iOS 16+, light/dark/system themes, six accents, Russian and English.",
      ru: "Отсчёт до ближайшего прибытия или отправления, отставание вручную или по GPS, весь маршрут по реальным путям OpenStreetMap, приёмка и сдача вагона, история рейсов и уведомления. Работает без сети — расписание хранится на устройстве. iOS 16+, светлая/тёмная/системная тема, шесть акцентов, русский и английский.",
    },
  },
  {
    slug: "SmartPins",
    name: "SmartPins",
    href: LINKS.smartpins,
    year: "2025",
    stack: ["C#", ".NET 8", "Win32"],
    summary: {
      en: "Keep any window on top: hotkey, button or a click on the window itself.",
      ru: "Держит любое окно поверх остальных: горячая клавиша, кнопка или клик по самому окну.",
    },
    detail: {
      en: "Windows 10/11 tray utility in .NET 8. Pin mode follows the cursor so you click the window you mean, pinned windows get an optional neon border and a corner pin icon, a blacklist hides noisy apps by process name, and the global shortcut is rebindable from settings.",
      ru: "Утилита для Windows 10/11 на .NET 8, живёт в трее. Режим закрепления идёт за курсором — кликаешь именно по нужному окну, закреплённые получают неоновую рамку и иконку в углу, чёрный список скрывает шумные приложения по имени процесса, глобальную клавишу можно переназначить.",
    },
  },
  {
    slug: "export-ya.music",
    name: "export-ya.music",
    href: LINKS.music,
    year: "2025",
    stack: ["JavaScript"],
    summary: {
      en: "Userscript that scrolls a Yandex Music playlist to the end and exports every track to a text file.",
      ru: "Юзерскрипт, который пролистывает плейлист Яндекс Музыки до конца и выгружает все треки в текстовый файл.",
    },
    detail: {
      en: "The playlist renders through a virtual scroller, so copying only ever gives you the visible thirty tracks. The script walks the list, remembers every label it has seen, retries when new batches stall, and prints a clean artist — title list.",
      ru: "Плейлист рендерится виртуальным скроллом, поэтому копирование даёт только видимые тридцать треков. Скрипт проходит список, запоминает каждую увиденную подпись, повторяет попытку, если порция не подгрузилась, и выдаёт аккуратный список «исполнитель — трек».",
    },
  },
  {
    slug: "Heroku",
    name: "Heroku",
    href: LINKS.heroku,
    year: "2025",
    stack: ["Python", "Telethon"],
    summary: {
      en: "A fork of the Heroku userbot that I keep patched and running.",
      ru: "Форк юзербота Heroku, который держу починенным и работающим.",
    },
    detail: {
      en: "My working copy of a well-known Telegram userbot: fixed installer, private modules and the kind of glue that only makes sense after running it for a year.",
      ru: "Моя рабочая копия известного Telegram-юзербота: починенный установщик, приватные модули и тот клей, который имеет смысл только после года эксплуатации.",
    },
  },
];

export type Note = {
  slug: string;
  date: string;
  title: Record<Lang, string>;
  lead: Record<Lang, string>;
  body: Record<Lang, string[]>;
};

export const NOTES: Note[] = [
  {
    slug: "payments-in-a-chat",
    date: "2026-05-24",
    title: {
      en: "Fifteen payment systems, one webhook shape",
      ru: "Пятнадцать платёжек, одна форма вебхука",
    },
    lead: {
      en: "How the bot stays sane when every provider invents its own idea of a successful payment.",
      ru: "Как бот не сходит с ума, когда у каждого провайдера своё представление об успешном платеже.",
    },
    body: {
      en: [
        "Every provider sends something different: one signs the body, another signs headers, a third puts the status in a query string. The temptation is to write fifteen handlers and a page of ifs. The better move is one internal event — payment settled — and fifteen small adapters that translate into it.",
        "Idempotency is the whole game. Webhooks retry, users tap twice, bots restart mid-flow. Every settlement carries a provider id and a unique key, and the database refuses the second write. If a payment cannot be matched to an order, it goes to a quarantine table instead of being dropped.",
        "The rest is boring on purpose: a job that reconciles nightly against the provider APIs, so a lost webhook costs an hour, not a customer.",
      ],
      ru: [
        "Каждый провайдер присылает своё: один подписывает тело, второй — заголовки, третий кладёт статус в query string. Соблазн — написать пятнадцать обработчиков и страницу if'ов. Правильнее — одно внутреннее событие «платёж прошёл» и пятнадцать маленьких адаптеров, которые в него переводят.",
        "Вся игра в идемпотентности. Вебхуки повторяются, пользователи жмут дважды, боты перезапускаются посреди сценария. У каждого платежа есть id провайдера и уникальный ключ, а база отказывает второй записи. Если платёж не сопоставился с заказом, он уходит в карантинную таблицу, а не в никуда.",
        "Дальше всё нарочно скучно: ночная сверка с API провайдеров, чтобы потерянный вебхук стоил часа, а не клиента.",
      ],
    },
  },
  {
    slug: "one-screen-one-number",
    date: "2026-03-02",
    title: {
      en: "One screen, one number",
      ru: "Один экран, одна цифра",
    },
    lead: {
      en: "What survived three rewrites of the app for train attendants.",
      ru: "Что выжило после трёх переписываний приложения для проводников.",
    },
    body: {
      en: [
        "The first build had a schedule, a map and settings. The map was beautiful and nobody opened it. The app is used for three seconds between stations, and in those seconds the only thing that matters is how long until the next one.",
        "So the main screen became that number: big, readable with one eye, with a timer that keeps counting while the phone is in a pocket. Delay moved next to it — by hand, or estimated from GPS when the train drifts. Everything else went behind a long press.",
        "The map stayed, but as a secondary screen: the route on real OpenStreetMap tracks, stations labelled, the train marker moving. It answers a different question — where am I — and that question can wait.",
      ],
      ru: [
        "В первой версии были расписание, карта и настройки. Карта была красивой, и её никто не открывал. Приложение используют три секунды между станциями, и в эти секунды важно только одно: сколько до следующей.",
        "Так главный экран стал этой цифрой: крупной, читаемой одним глазом, с таймером, который тикает, пока телефон в кармане. Рядом переехало отставание — вручную или по GPS, когда поезд ушёл от графика. Всё остальное спряталось под долгое нажатие.",
        "Карта осталась, но вторым экраном: маршрут по реальным путям OpenStreetMap, подписанные станции, движущийся маркер поезда. Она отвечает на другой вопрос — где я, — и этот вопрос может подождать.",
      ],
    },
  },
  {
    slug: "subscription-templates",
    date: "2026-01-18",
    title: {
      en: "Client templates break quietly",
      ru: "Клиентские шаблоны ломаются тихо",
    },
    lead: {
      en: "A subscription that renders is not a subscription that works on every client.",
      ru: "Подписка, которая отрендерилась, — не подписка, которая работает во всех клиентах.",
    },
    body: {
      en: [
        "One template, six clients, six opinions about the same YAML. mihomo is strict about duplicate keys, Stash wants different field names, v2rayN silently ignores whatever it does not recognise.",
        "What helped: treat the subscription URL as an API. Pin a User-Agent per client, dump the response, diff before and after every change. A one-line edit that looks harmless shows up as a whole block disappearing for exactly one app.",
        "And keep a known-good template next to the one you are editing. When something breaks at two in the morning you want a file you can push without thinking.",
      ],
      ru: [
        "Один шаблон, шесть клиентов и шесть мнений об одном YAML. mihomo строг к дублирующимся ключам, Stash хочет другие имена полей, v2rayN молча игнорирует всё, что не узнал.",
        "Что помогло: относиться к ссылке подписки как к API. Зафиксировать User-Agent на каждый клиент, сохранять ответ и делать diff до и после каждой правки. Правка в одну строку, которая выглядит безобидно, оказывается целиком пропавшим блоком ровно в одном приложении.",
        "И держать заведомо рабочий шаблон рядом с тем, который правишь. Когда что-то сломалось в два ночи, нужен файл, который можно залить не думая.",
      ],
    },
  },
];

export const COPY = {
  role: { en: "Python developer · bots & automation", ru: "Python-разработчик · боты и автоматизация" },
  nav: {
    home: { en: "Home", ru: "Главная" },
    projects: { en: "Projects", ru: "Проекты" },
    notes: { en: "Notes", ru: "Заметки" },
    about: { en: "About", ru: "Обо мне" },
  },
  home: {
    status: { en: "Open to work", ru: "Открыт к работе" },
    lead: {
      en: "I build Telegram bots and the boring backends behind them — subscriptions, payments, panels, the parts that keep working at night.",
      ru: "Делаю Telegram-ботов и скучные бэкенды за ними — подписки, платежи, панели, то, что должно работать ночью.",
    },
    sub: {
      en: "Python most days, Swift and C# when the job leaves the server. UTC+4, taking small well-defined projects.",
      ru: "Чаще всего Python, Swift и C#, когда задача уходит с сервера. UTC+4, беру небольшие понятные проекты.",
    },
    focusTitle: { en: "What I do", ru: "Чем занимаюсь" },
    focus: [
      {
        title: { en: "Bots & automation", ru: "Боты и автоматизация" },
        text: {
          en: "Telegram bots on aiogram and Telethon: cabinets, payments, alerts, admin flows that replace a spreadsheet.",
          ru: "Telegram-боты на aiogram и Telethon: кабинеты, платежи, оповещения, админ-сценарии вместо таблицы.",
        },
      },
      {
        title: { en: "Backend glue", ru: "Бэкенд-клей" },
        text: {
          en: "FastAPI, PostgreSQL, Redis, Docker: small services and workers that hold infrastructure together.",
          ru: "FastAPI, PostgreSQL, Redis, Docker: небольшие сервисы и воркеры, которые склеивают инфраструктуру.",
        },
      },
      {
        title: { en: "Client utilities", ru: "Клиентские утилиты" },
        text: {
          en: "iOS apps in Swift with widgets and maps, Windows tools in C# for the two clicks you repeat every hour.",
          ru: "iOS-приложения на Swift с виджетами и картами, утилиты для Windows на C#, ради тех двух кликов каждый час.",
        },
      },
    ],
    projectsTitle: { en: "Selected projects", ru: "Избранные проекты" },
    allProjects: { en: "All projects", ru: "Все проекты" },
    notesTitle: { en: "Recent notes", ru: "Последние заметки" },
    allNotes: { en: "All notes", ru: "Все заметки" },
    contactTitle: { en: "Working together", ru: "Как работаем" },
    contactText: {
      en: "Describe the task in two lines. I will say whether I can do it, how long it takes and what it costs — before any code is written.",
      ru: "Опиши задачу в двух строчках. Скажу, возьмусь ли, сколько это займёт и сколько стоит — до того, как будет написан код.",
    },
    contactCta: { en: "Write on Telegram", ru: "Написать в Telegram" },
  },
  projects: {
    title: { en: "Projects", ru: "Проекты" },
    lead: {
      en: "What I keep public and actually run. Each one started as a chore I refused to do twice.",
      ru: "То, что держу публично и реально использую. Каждое началось с рутины, которую не хотелось делать дважды.",
    },
    stack: { en: "Stack", ru: "Стек" },
    open: { en: "Open on GitHub", ru: "Открыть на GitHub" },
  },
  notes: {
    title: { en: "Notes", ru: "Заметки" },
    lead: {
      en: "Short write-ups about things that broke, and what fixed them.",
      ru: "Короткие разборы того, что ломалось, и что помогло.",
    },
    back: { en: "All notes", ru: "Все заметки" },
    minutes: { en: "min read", ru: "мин чтения" },
  },
  about: {
    title: { en: "About", ru: "Обо мне" },
    lead: {
      en: "Python developer from UTC+4. I like problems that end with something working.",
      ru: "Python-разработчик из UTC+4. Люблю задачи, которые заканчиваются работающей штукой.",
    },
    body: {
      en: [
        "I started with userbots and stayed for the infrastructure behind them: panels, subscriptions, nodes, the unglamorous parts that break at night. Most of my work turns a messy manual routine into one command.",
        "I read code before writing it, prefer boring solutions, and would rather spend an hour on a script than ten minutes on the same task every week. If a fitting tool already exists, I use it instead of building a worse one.",
      ],
      ru: [
        "Начинал с юзерботов и остался ради инфраструктуры за ними: панели, подписки, ноды — непарадная часть, которая ломается ночью. Большая часть работы — превратить рваную ручную рутину в одну команду.",
        "Сначала читаю код, потом пишу. Люблю скучные решения и предпочту час на скрипт десяти минутам одной и той же задачи каждую неделю. Если подходящий инструмент уже есть — беру его, а не пишу худший.",
      ],
    },
    stackTitle: { en: "Toolbox", ru: "Инструменты" },
    elsewhere: { en: "Elsewhere", ru: "Где ещё" },
    availability: {
      en: "Available for small projects and automation work.",
      ru: "Открыт к небольшим проектам и задачам по автоматизации.",
    },
  },
  footer: {
    built: { en: "Built with React and Vite.", ru: "Сделано на React и Vite." },
    source: { en: "Source", ru: "Исходники" },
  },
  theme: { en: "Toggle theme", ru: "Сменить тему" },
  lang: { en: "Switch language", ru: "Сменить язык" },
};
