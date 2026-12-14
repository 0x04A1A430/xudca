import {
  siJavascript,
  siPython,
  siSharp,
  siSwift,
  siTelegram,
  siTypescript,
} from "simple-icons";

export type LangKey = "python" | "swift" | "csharp" | "javascript" | "typescript" | "telegram";

const MAP: Record<LangKey, { path: string; title: string; hint: string }> = {
  python: { path: siPython.path, title: siPython.title, hint: "#4b8bbe" },
  swift: { path: siSwift.path, title: siSwift.title, hint: "#e05a3a" },
  csharp: { path: siSharp.path, title: siSharp.title, hint: "#7c5cbf" },
  javascript: { path: siJavascript.path, title: siJavascript.title, hint: "#b8a034" },
  typescript: { path: siTypescript.path, title: siTypescript.title, hint: "#4a7fc1" },
  telegram: { path: siTelegram.path, title: siTelegram.title, hint: "#3f9fd0" },
};

export function LangIcon({ lang, size = 15 }: { lang: LangKey; size?: number }) {
  const item = MAP[lang];
  return (
    <svg
      className="lang-icon"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role="img"
      aria-label={item.title}
      style={{ ["--hint" as string]: item.hint }}
    >
      <path d={item.path} fill="currentColor" />
    </svg>
  );
}
