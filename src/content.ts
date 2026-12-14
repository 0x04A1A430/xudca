export const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  site: "https://0x04a1a430.github.io/xudca/",
  repo: "https://github.com/0x04A1A430/xudca",
};

type Bi = { ru: string; en: string };

export const COPY = {
  name: "cy6su",
  intro: {
    ru: "Привет! Я cy6su, пишу ботов и приложения, которые должны работать, пока все спят.",
    en: "Hey! I'm cy6su, I write bots and apps that have to keep working while everyone sleeps.",
  } satisfies Bi,
  projectsLead: { ru: "Что сделано", en: "What exists" } satisfies Bi,
  projects: {
    ru: [
      { name: "x1lagent", lang: "python", stars: 1, href: "https://github.com/0x04A1A430/remnawave-bot", note: "телеграм-бот для подписок Remnawave: кабинет, платёжные системы, рефералка" },
      { name: "Journey.", lang: "swift", stars: 1, href: "https://github.com/0x04A1A430/konduktor", note: "iOS-приложение для проводников: отсчёт до станции, маршрут по путям, работа без сети" },
      { name: "SmartPins", lang: "csharp", stars: 2, href: "https://github.com/0x04A1A430/SmartPins", note: "утилита для Windows: держит окно поверх остальных по горячей клавише" },
      { name: "export-ya.music", lang: "javascript", stars: 2, href: "https://github.com/0x04A1A430/export-ya.music", note: "скрипт, который выгружает плейлист Яндекс Музыки в текстовый файл" },
      { name: "Heroku", lang: "telegram", stars: 1, href: "https://github.com/0x04A1A430/Heroku", note: "форк телеграм-юзербота, который я держу починенным" },
    ],
    en: [
      { name: "x1lagent", lang: "python", stars: 1, href: "https://github.com/0x04A1A430/remnawave-bot", note: "Telegram bot for Remnawave subscriptions: cabinet, payments, referrals" },
      { name: "Journey.", lang: "swift", stars: 1, href: "https://github.com/0x04A1A430/konduktor", note: "iOS app for train conductors: countdown to the station, route on real tracks, works offline" },
      { name: "SmartPins", lang: "csharp", stars: 2, href: "https://github.com/0x04A1A430/SmartPins", note: "Windows utility that keeps a window on top by hotkey" },
      { name: "export-ya.music", lang: "javascript", stars: 2, href: "https://github.com/0x04A1A430/export-ya.music", note: "script that dumps a Yandex Music playlist into a text file" },
      { name: "Heroku", lang: "telegram", stars: 1, href: "https://github.com/0x04A1A430/Heroku", note: "a Telegram userbot fork I keep from falling apart" },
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
};
