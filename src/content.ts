export const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  site: "https://0x04a1a430.github.io/xudca/",
  repo: "https://github.com/0x04A1A430/xudca",
  x1lagent: "https://github.com/0x04A1A430/remnawave-bot",
  journey: "https://github.com/0x04A1A430/konduktor",
  smartpins: "https://github.com/0x04A1A430/SmartPins",
  exportya: "https://github.com/0x04A1A430/export-ya.music",
  heroku: "https://github.com/0x04A1A430/Heroku",
};

type Bi = { ru: string; en: string };

export const COPY = {
  name: "cy6su",
  intro: {
    ru: "Привет! Я cy6su, пишу ботов и приложения, которые должны работать, пока все спят.",
    en: "Hey! I'm cy6su, I write bots and apps that have to keep working while everyone sleeps.",
  } satisfies Bi,
  lines: {
    ru: [
      { before: "Делаю", items: [["x1lagent", LINKS.x1lagent], ["Journey.", LINKS.journey], ["SmartPins", LINKS.smartpins]] },
      { before: "Держу в рабочем виде", items: [["Heroku", LINKS.heroku], ["export-ya.music", LINKS.exportya]] },
    ],
    en: [
      { before: "Building", items: [["x1lagent", LINKS.x1lagent], ["Journey.", LINKS.journey], ["SmartPins", LINKS.smartpins]] },
      { before: "Keeping alive", items: [["Heroku", LINKS.heroku], ["export-ya.music", LINKS.exportya]] },
    ],
  },
  craft: {
    ru: "Пишу с 2019 года на Python, потом на Swift и C#. Читаю исходники чаще, чем документацию.",
    en: "Writing Python since 2019, then Swift and C#. I read source code more often than docs.",
  } satisfies Bi,
  findMe: { ru: "Найти меня", en: "Find me on" } satisfies Bi,
  orWrite: { ru: "Или напишите в Telegram: @cy6su", en: "Or message me on Telegram: @cy6su" } satisfies Bi,
  source: { ru: "исходники", en: "source" } satisfies Bi,
  theme: { ru: "Тёмная тема", en: "Dark theme" } satisfies Bi,
  themeAlt: { ru: "Светлая тема", en: "Light theme" } satisfies Bi,
  lang: { ru: "Сменить язык", en: "Switch language" } satisfies Bi,
  toTop: { ru: "Наверх", en: "Back to top" } satisfies Bi,
};
