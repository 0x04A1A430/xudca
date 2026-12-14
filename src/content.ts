export const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  site: "https://0x04a1a430.github.io/xudca/",
  repo: "https://github.com/0x04A1A430/xudca",
};

type Bi = { ru: string; en: string };

export type LangKey = "python" | "swift" | "csharp" | "javascript" | "typescript" | "telegram";

export type ProjectMeta = {
  repo: string;
  lang: LangKey;
  langName: string;
  stars: number;
  pushed: string;
  license: string;
};

/** Real values read from the GitHub API; the page never invents a number. */
export const META: Record<string, ProjectMeta> = {
  x1lagent: { repo: "0x04A1A430/remnawave-bot", lang: "python", langName: "Python", stars: 1, pushed: "2026-12-14", license: "—" },
  "Journey.": { repo: "0x04A1A430/konduktor", lang: "swift", langName: "Swift", stars: 1, pushed: "2026-12-14", license: "—" },
  SmartPins: { repo: "0x04A1A430/SmartPins", lang: "csharp", langName: "C#", stars: 2, pushed: "2026-04-22", license: "MIT" },
  "export-ya.music": { repo: "0x04A1A430/export-ya.music", lang: "javascript", langName: "JavaScript", stars: 2, pushed: "2025-12-17", license: "—" },
  Heroku: { repo: "0x04A1A430/Heroku", lang: "telegram", langName: "Python", stars: 1, pushed: "2026-12-14", license: "—" },
};

export const COPY = {
  name: "cy6su",
  intro: {
    ru: "Привет! Я cy6su, пишу ботов и приложения, которые должны работать, пока все спят.",
    en: "Hey! I'm cy6su, I write bots and apps that have to keep working while everyone sleeps.",
  } satisfies Bi,
  projectsLead: { ru: "Что сделано", en: "What exists" } satisfies Bi,
  projects: {
    ru: [
      { name: "x1lagent", note: "телеграм-бот для подписок Remnawave: кабинет, платёжные системы, рефералка" },
      { name: "Journey.", note: "iOS-приложение для проводников: отсчёт до станции, маршрут по путям, работа без сети" },
      { name: "SmartPins", note: "утилита для Windows: держит окно поверх остальных по горячей клавише" },
      { name: "export-ya.music", note: "скрипт, который выгружает плейлист Яндекс Музыки в текстовый файл" },
      { name: "Heroku", note: "форк телеграм-юзербота, который я держу починенным" },
    ],
    en: [
      { name: "x1lagent", note: "Telegram bot for Remnawave subscriptions: cabinet, payments, referrals" },
      { name: "Journey.", note: "iOS app for train conductors: countdown to the station, route on real tracks, works offline" },
      { name: "SmartPins", note: "Windows utility that keeps a window on top by hotkey" },
      { name: "export-ya.music", note: "script that dumps a Yandex Music playlist into a text file" },
      { name: "Heroku", note: "a Telegram userbot fork I keep from falling apart" },
    ],
  },
  craft: {
    ru: "Пишу с 2019 года на Python, потом на Swift и C#. Читаю исходники чаще, чем документацию.",
    en: "Writing Python since 2019, then Swift and C#. I read source code more often than docs.",
  } satisfies Bi,
  beforeHandle: { ru: "Пишите в Telegram —", en: "Write to me on Telegram —" } satisfies Bi,
  afterHandle: { ru: "— или смотрите код на", en: "— or read the code on" } satisfies Bi,
  source: { ru: "исходники", en: "source" } satisfies Bi,
  copied: { ru: "скопировано", en: "copied" } satisfies Bi,
  copy: { ru: "Скопировать @cy6su", en: "Copy @cy6su" } satisfies Bi,
  theme: { ru: "Тёмная тема", en: "Dark theme" } satisfies Bi,
  themeAlt: { ru: "Светлая тема", en: "Light theme" } satisfies Bi,
  lang: { ru: "Сменить язык", en: "Switch language" } satisfies Bi,
  toTop: { ru: "Наверх", en: "Back to top" } satisfies Bi,
  details: { ru: "детали", en: "details" } satisfies Bi,
  close: { ru: "закрыть", en: "close" } satisfies Bi,
  clone: { ru: "клонировать", en: "clone" } satisfies Bi,
  open: { ru: "открыть", en: "open" } satisfies Bi,
  language: { ru: "язык", en: "language" } satisfies Bi,
  pushed: { ru: "последний коммит", en: "last commit" } satisfies Bi,
  starsLabel: { ru: "звёзды", en: "stars" } satisfies Bi,
  license: { ru: "лицензия", en: "licence" } satisfies Bi,
  palette: { ru: "Куда идём?", en: "Where to?" } satisfies Bi,
  paletteEmpty: { ru: "Ничего нет", en: "Nothing here" } satisfies Bi,
  paletteOpen: { ru: "Поиск по странице", en: "Search the page" } satisfies Bi,
  cmdTheme: { ru: "Тема: переключить", en: "Theme: toggle" } satisfies Bi,
  cmdLang: { ru: "Язык: переключить", en: "Language: toggle" } satisfies Bi,
  cmdCopy: { ru: "Скопировать @cy6su", en: "Copy @cy6su" } satisfies Bi,
  cmdTop: { ru: "Наверх страницы", en: "Back to top" } satisfies Bi,
  cmdContact: { ru: "Написать в Telegram", en: "Write on Telegram" } satisfies Bi,
  sectionProjects: { ru: "Раздел: работы", en: "Section: work" } satisfies Bi,
  sectionContact: { ru: "Раздел: контакт", en: "Section: contact" } satisfies Bi,
  egg: { ru: "↑↑↓↓←→←→BA — нашёл", en: "↑↑↓↓←→←→BA — found" } satisfies Bi,
};
