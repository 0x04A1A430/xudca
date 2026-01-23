import {
  SiDotnet,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiRust,
  SiTelegram,
  SiTypescript,
} from "react-icons/si";
import { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "cysu",
    name: "cysu.ru",
    description:
      "Учебная платформа: предметы, задания, роли, тг бот для управления.",
    languages: ["Python", "HTML", "CSS", "JS"],
    link: "https://cysu.ru/",
    type: "web",
  },
  {
    id: "orchestrator",
    name: "orchestrator",
    description:
      "Создание своего бота для перехвата удаленных сообщений и медиа с TTL.",
    languages: ["Python", "Telegram API"],
    link: "https://t.me/anwdkjhayuidgybot?start=start",
    type: "bot",
  },
  {
    id: "export-ya-music",
    name: "export-ya.music",
    description: "Экспорт музыки из Яндекс Музыки в txt.",
    languages: ["Python"],
    link: "https://github.com/cy7su/export-ya.music",
    type: "tool",
  },
  {
    id: "meat",
    name: "meat",
    description:
      "Стиллер телеграмм сессий. Рекурсивный поиск папок TG по всем дискам.",
    languages: ["Rust"],
    link: "https://github.com/cy7su/meat",
    type: "tool",
  },
  {
    id: "smartpins",
    name: "SmartPins",
    description: "Закрепление окон в Windows на хоткей.",
    languages: ["C#"],
    link: "https://github.com/cy7su/SmartPins",
    type: "tool",
  },
  {
    id: "weatcybot",
    name: "weatcybot",
    description: "Бот о погоде: каждое утро и по текущему запросу.",
    languages: ["Python"],
    link: "https://t.me/weatcybot?start=start",
    type: "bot",
  },
];

export const SKILLS = [
  { name: "Python", icon: <SiPython />, color: "#3776AB", level: 82 },
  { name: "Rust", icon: <SiRust />, color: "#DEA584", level: 64 },
  { name: "C#", icon: <SiDotnet />, color: "#512BD4", level: 58 },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", level: 71 },
  { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26", level: 88 },
  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E", level: 76 },
  { name: "Telegram", icon: <SiTelegram />, color: "#26A5E4", level: 79 },
];
