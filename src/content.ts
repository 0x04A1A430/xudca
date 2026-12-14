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
  tech: string;
  note: Record<Lang, string>;
};

export const PROJECTS: Project[] = [
  {
    name: "x1lagent",
    href: LINKS.remnawave,
    tech: "Python, aiogram, PostgreSQL",
    note: {
      ru: "Бот, который продаёт и обслуживает VPN-подписки поверх панели Remnawave: кабинет, пятнадцать платёжных систем, рефералка, промокоды.",
      en: "A bot that sells and runs VPN subscriptions on top of the Remnawave panel: cabinet, fifteen payment systems, referrals, promo codes.",
    },
  },
  {
    name: "Journey.",
    href: LINKS.konduktor,
    tech: "Swift, iOS 16+",
    note: {
      ru: "Приложение для проводника: отсчёт до станции, отставание от графика, маршрут по настоящим путям, приёмка и сдача вагона, работа без сети.",
      en: "An app for train conductors: countdown to the next station, delay against the timetable, the route on real tracks, carriage handover, works offline.",
    },
  },
  {
    name: "SmartPins",
    href: LINKS.smartpins,
    tech: "C#, .NET 8, Windows",
    note: {
      ru: "Держит любое окно поверх остальных: горячая клавиша, режим клика по окну, неоновая рамка, чёрный список по имени процесса.",
      en: "Keeps any window above the rest: a hotkey, click-to-pin mode, a neon border, a blacklist by process name.",
    },
  },
  {
    name: "export-ya.music",
    href: LINKS.music,
    tech: "JavaScript, userscript",
    note: {
      ru: "Проходит плейлист Яндекс Музыки через виртуальный скролл и выгружает все треки в текстовый файл — без потерь на длинных списках.",
      en: "Walks a Yandex Music playlist through its virtual scroller and exports every track to a text file without dropping any on long lists.",
    },
  },
  {
    name: "Heroku",
    href: LINKS.heroku,
    tech: "Python, Telethon",
    note: {
      ru: "Форк юзербота, который я держу починенным: свои модули и клей, понятный только после года эксплуатации.",
      en: "A fork of the Heroku userbot I keep patched: private modules and the glue that only makes sense after a year of running it.",
    },
  },
];

export const COPY = {
  name: "cy6su",
  nav: {
    work: { ru: "работы", en: "work" },
    about: { ru: "обо мне", en: "about" },
    contact: { ru: "написать", en: "contact" },
  },
  hero: {
    title: {
      ru: "Всё, что должно держаться",
      en: "Things that have to hold",
    },
    lead: {
      ru: "Боты в Telegram, приложение для проводника, окно поверх всех окон — вещи, которым нельзя падать, пока меня нет рядом.",
      en: "Bots in Telegram, an app for train conductors, a window that stays on top — things that can't fall over while I'm away.",
    },
    action: { ru: "Написать в Telegram", en: "Message me on Telegram" },
    signed: {
      ru: "cy6su, пишу с 2019 года, UTC+4, открыт к работе",
      en: "cy6su, writing code since 2019, UTC+4, open to work",
    },
    note: {
      ru: "начиналось как любопытство",
      en: "it started as curiosity",
    },
  },
  work: {
    title: { ru: "Пять вещей, которые работают", en: "Five things that keep running" },
    link: { ru: "репозиторий", en: "repository" },
  },
  about: {
    title: { ru: "Кто это держит", en: "Who keeps it up" },
    body: {
      ru: [
        "Меня зовут cy6su. С 2019 года пишу на Python: сначала мелкие скрипты, потом сервисы, которые нельзя выключать. Больше всего времени уходит на x1lagent — магазин VPN-подписок внутри Telegram: платежи, кабинет, миграции, всё то, о чём не пишут в описаниях.",
        "Когда задача уходит с сервера, берусь за Swift и C#. Читаю исходники чаще, чем документацию: так быстрее понять, почему оно падает именно ночью.",
      ],
      en: [
        "I'm cy6su. I've been writing Python since 2019: small scripts first, then services that can't be turned off. Most of my time now goes into x1lagent, a VPN subscription shop inside Telegram — payments, cabinet, migrations, the parts nobody puts in a description.",
        "When the job leaves the server, I take up Swift and C#. I read source code more often than docs: it's the faster way to learn why something only falls over at night.",
      ],
    },
  },
  contact: {
    title: { ru: "Напишите", en: "Write to me" },
    note: {
      ru: "Telegram — самый быстрый способ. Остальное лежит на GitHub.",
      en: "Telegram is the fastest way. Everything else lives on GitHub.",
    },
    signature: {
      ru: "отвечаю обычно в тот же вечер",
      en: "i usually answer the same evening",
    },
  },
  footer: {
    source: { ru: "исходники", en: "source" },
    clock: { ru: "сейчас у меня", en: "my time is" },
  },
  theme: { ru: "тьма", en: "dark" },
  themeAlt: { ru: "свет", en: "light" },
};
