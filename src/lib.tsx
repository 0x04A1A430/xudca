import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Lang } from "./content";

type LangCtx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: <T>(value: Record<Lang, T>) => T;
};

const Ctx = createContext<LangCtx | null>(null);

function initialLang(): Lang {
  const stored = localStorage.getItem("lang");
  if (stored === "ru" || stored === "en") return stored;
  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = <T,>(value: Record<Lang, T>) => value[lang];

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n outside LangProvider");
  return ctx;
}

export function useTheme() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, setDark] as const;
}

export const formatDate = (iso: string, lang: Lang) =>
  new Date(iso + "T12:00:00").toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const readingTime = (paragraphs: string[]) =>
  Math.max(2, Math.round(paragraphs.join(" ").split(/\s+/).length / 180));
