export type Lang = "en" | "ru";

export const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  repo: "https://github.com/0x04A1A430/xudca",
  remnawave: "https://github.com/0x04A1A430/remnawave-bot",
  konduktor: "https://github.com/0x04A1A430/konduktor",
  smartpins: "https://github.com/0x04A1A430/SmartPins",
  music: "https://github.com/0x04A1A430/export-ya.music",
  heroku: "https://github.com/0x04A1A430/Heroku",
};

export type Project = {
  name: string;
  href: string;
  year: string;
  favicon: string;
  note: Record<Lang, string>;
};

export const PROJECTS: Project[] = [
  {
    name: "x1lagent",
    href: LINKS.remnawave,
    year: "2026",
    favicon: "https://github.com/0x04A1A430.png",
    note: {
      en: "Telegram bot that sells and runs VPN subscriptions on top of the Remnawave panel — user cabinet, 15+ payment systems, referrals and promo codes.",
      ru: "Telegram-бот, который продаёт и обслуживает VPN-подписки поверх панели Remnawave — кабинет, 15+ платёжек, рефералка и промокоды.",
    },
  },
  {
    name: "konduktor",
    href: LINKS.konduktor,
    year: "2026",
    favicon: "https://github.com/0x04A1A430.png",
    note: {
      en: "Journey. — iOS app for train car attendants: countdown to the next station, delay, the route on real map tracks, carriage handover, offline.",
      ru: "Journey. — iOS-приложение для проводника: отсчёт до станции, отставание, маршрут по реальным путям, приёмка и сдача вагона, офлайн.",
    },
  },
  {
    name: "SmartPins",
    href: LINKS.smartpins,
    year: "2025",
    favicon: "https://github.com/0x04A1A430.png",
    note: {
      en: "Keep any window on top on Windows 10/11 — hotkey, cursor pin mode, neon border, blacklist by process, .NET 8 tray app.",
      ru: "Держит любое окно поверх остальных в Windows 10/11 — клавиша, режим клика по окну, неоновая рамка, чёрный список, .NET 8.",
    },
  },
  {
    name: "export-ya.music",
    href: LINKS.music,
    year: "2025",
    favicon: "https://github.com/0x04A1A430.png",
    note: {
      en: "Userscript that walks a Yandex Music playlist through its virtual scroller and exports every track to a text file.",
      ru: "Юзерскрипт, который проходит плейлист Яндекс Музыки через виртуальный скролл и выгружает все треки в текстовый файл.",
    },
  },
  {
    name: "Heroku",
    href: LINKS.heroku,
    year: "2025",
    favicon: "https://github.com/0x04A1A430.png",
    note: {
      en: "A fork of the Heroku userbot I keep patched — private modules and the glue that only makes sense after a year of running it.",
      ru: "Форк юзербота Heroku, который держу починенным — приватные модули и клей, понятный только после года эксплуатации.",
    },
  },
];

export type Note = {
  date: string;
  title: Record<Lang, string>;
  lead: Record<Lang, string>;
};

export const NOTES: Note[] = [
  {
    date: "2026-05-24",
    title: {
      en: "Fifteen payment systems, one webhook shape",
      ru: "Пятнадцать платёжек, одна форма вебхука",
    },
    lead: {
      en: "One internal event and fifteen adapters instead of fifteen handlers; idempotency keys everywhere, and payments that match nothing go to quarantine.",
      ru: "Одно внутреннее событие и пятнадцать адаптеров вместо пятнадцати обработчиков; ключи идемпотентности везде, а несопоставленные платежи уходят в карантин.",
    },
  },
  {
    date: "2026-03-02",
    title: {
      en: "One screen, one number",
      ru: "Один экран, одна цифра",
    },
    lead: {
      en: "What survived three rewrites of the app for train attendants: the countdown, and everything else behind a long press.",
      ru: "Что выжило после трёх переписываний приложения для проводников: отсчёт, а всё остальное — под долгим нажатием.",
    },
  },
  {
    date: "2026-01-18",
    title: {
      en: "Client templates break quietly",
      ru: "Клиентские шаблоны ломаются тихо",
    },
    lead: {
      en: "Treat the subscription URL as an API: pin a User-Agent per client, diff the response, keep a known-good template beside the one you edit.",
      ru: "Относиться к ссылке подписки как к API: зафиксировать User-Agent на клиент, сравнивать ответы, держать рабочий шаблон рядом с правимым.",
    },
  },
];

export const COPY = {
  name: "cy6su",
  intro: {
    en: [
      "Hey! I’m cy6su — a developer who keeps bots and small infrastructure running.",
      "Python most days: Telegram bots, payment flows, panels and the cron jobs nobody wants to think about. Swift and C# when the job leaves the server.",
      "Based at UTC+4. Open to work — small, well-defined projects are the ones I do best.",
    ],
    ru: [
      "Привет! Я cy6su — разработчик, который держит ботов и небольшую инфраструктуру в рабочем состоянии.",
      "Чаще всего Python: Telegram-боты, платежи, панели и cron-задачи, о которых никто не хочет думать. Swift и C#, когда задача уходит с сервера.",
      "Живу в UTC+4. Открыт к работе — лучше всего получаются небольшие понятные проекты.",
    ],
  },
  projectsTitle: { en: "Projects", ru: "Проекты" },
  notesTitle: { en: "Notes", ru: "Заметки" },
  findMe: { en: "Find me on", ru: "Найти меня" },
  footer: { en: "Built with React and Vite · source", ru: "Сделано на React и Vite · исходники" },
  theme: { en: "Toggle theme", ru: "Сменить тему" },
  lang: { en: "Switch language", ru: "Сменить язык" },
  nav: {
    projects: { en: "Projects", ru: "Проекты" },
    notes: { en: "Notes", ru: "Заметки" },
  },
};
