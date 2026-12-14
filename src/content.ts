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

export type ProjectIcon = "terminal" | "train" | "pin" | "note" | "box";

export type Project = {
  name: string;
  href: string;
  icon: ProjectIcon;
  note: Record<Lang, string>;
};

export const PROJECTS: Project[] = [
  {
    name: "x1lagent",
    icon: "terminal",
    href: LINKS.remnawave,
    note: {
      en: "Telegram bot that sells and runs VPN subscriptions on top of the Remnawave panel — cabinet, 15+ payment systems, referrals, promo codes.",
      ru: "Telegram-бот, который продаёт и обслуживает VPN-подписки поверх панели Remnawave — кабинет, 15+ платёжек, рефералка, промокоды.",
    },
  },
  {
    name: "Journey.",
    icon: "train",
    href: LINKS.konduktor,
    note: {
      en: "iOS app for train car attendants: countdown to the next station, delay, the route on real map tracks, carriage handover, offline.",
      ru: "iOS-приложение для проводника: отсчёт до станции, отставание, маршрут по реальным путям, приёмка и сдача вагона, офлайн.",
    },
  },
  {
    name: "SmartPins",
    icon: "pin",
    href: LINKS.smartpins,
    note: {
      en: "Keeps any window on top in Windows 10/11 — hotkey, cursor pin mode, neon border, blacklist by process.",
      ru: "Держит любое окно поверх остальных в Windows 10/11 — клавиша, режим клика по окну, неоновая рамка, чёрный список.",
    },
  },
  {
    name: "export-ya.music",
    icon: "note",
    href: LINKS.music,
    note: {
      en: "Userscript that walks a Yandex Music playlist through its virtual scroller and exports every track to a text file.",
      ru: "Юзерскрипт, который проходит плейлист Яндекс Музыки через виртуальный скролл и выгружает все треки в файл.",
    },
  },
  {
    name: "Heroku",
    icon: "box",
    href: LINKS.heroku,
    note: {
      en: "A fork of the Heroku userbot I keep patched — private modules and the glue that only makes sense after a year of running it.",
      ru: "Форк юзербота Heroku, который держу починенным — приватные модули и клей, понятный только после года эксплуатации.",
    },
  },
];

export const COPY = {
  name: "cy6su",
  intro: {
    en: "Hey! I’m cy6su — a developer who keeps bots and small infrastructure running.",
    ru: "Привет! Я cy6su — разработчик, который держит ботов и небольшую инфраструктуру в рабочем состоянии.",
  },
  stack: {
    en: "Python most days, Swift and C# when the job leaves the server. Based at UTC+4, open to work.",
    ru: "Чаще всего Python, Swift и C# — когда задача уходит с сервера. Живу в UTC+4, открыт к работе.",
  },
  projectsTitle: { en: "Projects", ru: "Проекты" },
  findMe: { en: "Find me on", ru: "Найти меня" },
  theme: { en: "Toggle theme", ru: "Сменить тему" },
  lang: { en: "Switch language", ru: "Сменить язык" },
};
