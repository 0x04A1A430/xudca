import type { ReactNode } from "react";
import { COPY, LINKS, PROJECTS } from "./content";
import type { Lang } from "./lib";
import { useLang, useTheme } from "./lib";

const t = (r: Record<Lang, string>, lang: Lang) => r[lang];

const Glyph = {
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.3-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.1-.12-.3-.52-1.48.1-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.84 0c2.22-1.5 3.2-1.19 3.2-1.19.62 1.6.22 2.78.11 3.08.75.8 1.2 1.84 1.2 3.1 0 4.43-2.71 5.4-5.28 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.9 4.3 18.9 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.4-4.9L18 6.1c.4-.3-.1-.5-.6-.2L7.2 12.3l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 2.6c.9-.3 1.6.2 1.3 1.7Z" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h13M13 6.5 18.5 12 13 17.5" />
    </svg>
  ),
};

const projectGlyph: Record<string, ReactNode> = {
  terminal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M6.5 10 9 12.5 6.5 15M12.5 15H17" />
    </svg>
  ),
  train: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="13" rx="3.2" />
      <path d="M5 11h14M8.5 20.5 7 22M15.5 20.5 17 22" />
      <circle cx="9" cy="14" r=".85" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r=".85" fill="currentColor" stroke="none" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.2c3.1 0 5.2 2.2 5.2 5 0 3.7-5.2 10.6-5.2 10.6S6.8 11.9 6.8 8.2c0-2.8 2.1-5 5.2-5Z" />
      <circle cx="12" cy="8" r="1.9" />
      <path d="M4.5 21h15" />
    </svg>
  ),
  note: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V6.2l10-2v11" />
      <circle cx="6.4" cy="18" r="2.6" />
      <circle cx="16.4" cy="15.2" r="2.6" />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.8 20.7 7.4v9.2L12 21.2 3.3 16.6V7.4L12 2.8Z" />
      <path d="M3.3 7.4 12 12l8.7-4.6M12 12v9.2" />
    </svg>
  ),
};

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();

  return (
    <div className="shell">
      <header className="top">
        <a className="mark" href="#top" aria-label={COPY.name}>
          <span className="mark-dot" />
          {COPY.name}
        </a>
        <span className="status">
          <span className="pulse" />
          {t(COPY.availability, lang)}
        </span>
        <nav className="top-nav">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <span className="ico">{Glyph.github}</span>
          </a>
          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <span className="ico">{Glyph.telegram}</span>
          </a>
          <button className="text-btn" onClick={() => setLang(lang === "en" ? "ru" : "en")}>
            {lang === "en" ? "RU" : "EN"}
          </button>
          <button className="ico" onClick={() => setDark(!dark)} aria-label={t(COPY.theme, lang)}>
            {dark ? Glyph.sun : Glyph.moon}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow rise">{t(COPY.eyebrow, lang)}</p>
          <h1 className="display">
            cy6su<span className="display-dot">.</span>
          </h1>
          <p className="statement rise">{t(COPY.statement, lang)}</p>

          <dl className="meta rise">
            <div>
              <dt>{t(COPY.metaLabels.tz, lang)}</dt>
              <dd>{COPY.metaValues.tz}</dd>
            </div>
            <div>
              <dt>{t(COPY.metaLabels.focus, lang)}</dt>
              <dd>{t(COPY.metaValues.focus, lang)}</dd>
            </div>
            <div>
              <dt>{t(COPY.metaLabels.stack, lang)}</dt>
              <dd>{COPY.metaValues.stack}</dd>
            </div>
            <div>
              <dt>{t(COPY.metaLabels.since, lang)}</dt>
              <dd>{COPY.metaValues.since}</dd>
            </div>
          </dl>
        </section>

        <section className="block">
          <h2 className="label">
            <span>01</span>
            {t(COPY.workTitle, lang)}
          </h2>
          <ul className="work">
            {PROJECTS.map((p, i) => (
              <li key={p.name}>
                <a className="row" href={p.href} target="_blank" rel="noopener noreferrer">
                  <span className="row-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="row-main">
                    <span className="row-head">
                      <span className="row-title">{p.name}</span>
                      <span className="row-meta">{t(p.meta, lang)}</span>
                    </span>
                    <span className="row-note">{t(p.note, lang)}</span>
                  </span>
                  <span className="row-glyph">{projectGlyph[p.icon]}</span>
                  <span className="row-arrow">{Glyph.arrow}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="block about">
          <h2 className="label">
            <span>02</span>
            {t(COPY.aboutTitle, lang)}
          </h2>
          <p className="prose-p">{t(COPY.about, lang)}</p>
        </section>

        <section className="block contact">
          <h2 className="label">
            <span>03</span>
            {t(COPY.contactTitle, lang)}
          </h2>
          <p className="prose-p">{t(COPY.contactNote, lang)}</p>
          <a className="cta" href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
            <span>{t(COPY.contactLine, lang)}</span>
            <span className="cta-handle">@cy6su</span>
            <span className="cta-arrow">{Glyph.arrow}</span>
          </a>
        </section>
      </main>

      <footer className="bottom">
        <span>© 2026 cy6su</span>
        <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
          {lang === "en" ? "source" : "исходники"}
        </a>
        <span className="bottom-far">UTC+4</span>
      </footer>
    </div>
  );
}
