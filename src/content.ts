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
  meta: Record<Lang, string>;
  note: Record<Lang, string>;
};

export const PROJECTS: Project[] = [
  {
    name: "x1lagent",
    icon: "terminal",
    href: LINKS.remnawave,
    meta: { en: "Telegram · Python", ru: "Telegram · Python" },
    note: {
      en: "Sells and runs VPN subscriptions on top of the Remnawave panel — user cabinet, 15+ payment systems, referrals, promo codes.",
      ru: "Продаёт и обслуживает VPN-подписки поверх панели Remnawave — кабинет, 15+ платёжек, рефералка, промокоды.",
    },
  },
  {
    name: "Journey.",
    icon: "train",
    href: LINKS.konduktor,
    meta: { en: "iOS · Swift", ru: "iOS · Swift" },
    note: {
      en: "Train car attendants' app: countdown to the next station, delay tracking, the route drawn on real OSM tracks, carriage handover, offline.",
      ru: "Приложение для проводника: отсчёт до станции, отставание, маршрут по реальным путям OSM, приёмка и сдача вагона, офлайн.",
    },
  },
  {
    name: "SmartPins",
    icon: "pin",
    href: LINKS.smartpins,
    meta: { en: "Windows · C#", ru: "Windows · C#" },
    note: {
      en: "Keeps any window above the others on Windows 10/11 — global hotkey, click-to-pin mode, neon border, blacklist by process.",
      ru: "Держит любое окно поверх остальных в Windows 10/11 — глобальная клавиша, режим клика по окну, неоновая рамка, чёрный список.",
    },
  },
  {
    name: "export-ya.music",
    icon: "note",
    href: LINKS.music,
    meta: { en: "Userscript · JS", ru: "Юзерскрипт · JS" },
    note: {
      en: "Walks a Yandex Music playlist through its virtual scroller and exports every track to a text file.",
      ru: "Проходит плейлист Яндекс Музыки через виртуальный скролл и выгружает все треки в текстовый файл.",
    },
  },
  {
    name: "Heroku",
    icon: "box",
    href: LINKS.heroku,
    meta: { en: "Userbot · Python", ru: "Юзербот · Python" },
    note: {
      en: "A fork of the Heroku userbot I keep patched — private modules and the glue that only makes sense after a year of running it.",
      ru: "Форк юзербота Heroku, который держу починенным — приватные модули и клей, понятный только после года эксплуатации.",
    },
  },
];

export const COPY = {
  name: "cy6su",
  eyebrow: {
    en: "developer · bots & small infrastructure",
    ru: "разработчик · боты и небольшая инфраструктура",
  },
  statement: {
    en: "I build things that have to stay online: a VPN shop inside Telegram, a railway app for the people who actually walk the train, a window pin for Windows.",
    ru: "Делаю то, что должно просто работать: магазин VPN внутри Telegram, приложение для тех, кто реально ходит по вагону, закрепление окон в Windows.",
  },
  availability: { en: "open to work", ru: "открыт к работе" },
  metaLabels: {
    tz: { en: "timezone", ru: "часовой пояс" },
    focus: { en: "focus", ru: "фокус" },
    stack: { en: "stack", ru: "стек" },
    since: { en: "shipping since", ru: "пишу код с" },
  },
  metaValues: {
    tz: "UTC+4",
    focus: {
      en: "bots · infrastructure",
      ru: "боты · инфраструктура",
    },
    stack: "python · swift · c#",
    since: "2019",
  },
  workTitle: { en: "Work", ru: "Работы" },
  aboutTitle: { en: "About", ru: "Обо мне" },
  about: {
    en: "Most of my time goes into Python services that talk to Telegram and to panels, plus the unglamorous part — migrations, payments, keeps-alive. The rest is smaller and more fun: an iOS app for people who actually walk the train, a utility that pins a window for me. I read sources more often than docs.",
    ru: "Большую часть времени пишу Python-сервисы, которые общаются с Telegram и панелями, и всё то непарадное, что вокруг — миграции, платежи, «чтобы не падало». Остальное мельче и интереснее: iOS-приложение для тех, кто реально ходит по вагону, утилита, которая закрепляет окно. Читаю исходники чаще, чем документацию.",
  },
  contactTitle: { en: "Contact", ru: "Контакты" },
  contactLine: { en: "Say hi", ru: "Напиши" },
  contactNote: {
    en: "Telegram is the fastest way to reach me. Everything else — on GitHub.",
    ru: "Быстрее всего — в Telegram. Остальное есть на GitHub.",
  },
  theme: { en: "Toggle theme", ru: "Сменить тему" },
  lang: { en: "Switch language", ru: "Сменить язык" },
};
