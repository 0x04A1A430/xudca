import type { ReactNode } from "react";
import { COPY, LINKS, NOTES, PROJECTS } from "./content";
import { formatDate, useLang, useTheme } from "./lib";

function MagicLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon?: string;
  children: ReactNode;
}) {
  return (
    <a
      className="magic"
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
    >
      {icon ? (
        <span className="magic-icon" style={{ backgroundImage: `url('${icon}')` }} />
      ) : null}
      {children}
    </a>
  );
}

const Icon = {
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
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
};

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();
  const t = <T,>(value: Record<string, T>) => value[lang] as T;

  return (
    <>
      <a className="logo" href="#top" aria-label="cy6su">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="41" height="41" rx="12" stroke="currentColor" strokeWidth="2.5" opacity=".35" />
          <path d="M16 16.5 32 31.5M32 16.5 16 31.5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      </a>

      <header className="nav">
        <div />
        <nav className="right">
          <a href="#projects">{t(COPY.nav.projects)}</a>
          <a href="#notes">{t(COPY.nav.notes)}</a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" title="GitHub">
            <span className="ico">{Icon.github}</span>
          </a>
          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" title="Telegram">
            <span className="ico">{Icon.telegram}</span>
          </a>
          <button
            className="link-btn"
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            title={t(COPY.lang)}
          >
            {lang === "en" ? "RU" : "EN"}
          </button>
          <button className="link-btn ico" onClick={() => setDark(!dark)} title={t(COPY.theme)}>
            {dark ? Icon.sun : Icon.moon}
          </button>
        </nav>
      </header>

      <main id="top">
        <div className="prose">
          <h1 className="slide-enter-50">{COPY.name}</h1>
        </div>

        <article className="prose slide-enter-content">
          <p>{t(COPY.intro)[0]}</p>
          <p>
            {
              lang === "en"
                ? "Python most days: Telegram bots, payment flows, panels and cron jobs nobody wants to think about — "
                : "Чаще всего Python: Telegram-боты, платежи, панели и cron-задачи, о которых никто не хочет думать — "
            }
            <MagicLink href={LINKS.remnawave} icon="https://github.com/0x04A1A430.png">
              x1lagent
            </MagicLink>{" "}
            <MagicLink href={LINKS.konduktor} icon="https://github.com/0x04A1A430.png">
              Journey.
            </MagicLink>
            {lang === "en"
              ? ". Swift and C# when the job leaves the server."
              : ". Swift и C#, когда задача уходит с сервера."}
          </p>
          <p>{t(COPY.intro)[2]}</p>

          <h2 id="projects">{t(COPY.projectsTitle)}</h2>
          <div className="items">
            {PROJECTS.map((p) => (
              <div className="item" key={p.name}>
                <div className="item-head">
                  <a className="item-title" href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                  <span className="item-year">{p.year}</span>
                </div>
                <p className="item-note">{t(p.note)}</p>
              </div>
            ))}
          </div>

          <h2 id="notes">{t(COPY.notesTitle)}</h2>
          <div className="items">
            {NOTES.map((n) => (
              <div className="item" key={n.date}>
                <div className="item-head">
                  <span className="item-title plain">{t(n.title)}</span>
                  <span className="item-year">{formatDate(n.date, lang)}</span>
                </div>
                <p className="item-note">{t(n.lead)}</p>
              </div>
            ))}
          </div>

          <hr />

          <p className="op50 small">{t(COPY.findMe)}</p>
          <p className="social">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <span className="ico">{Icon.github}</span> GitHub
            </a>
            <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
              <span className="ico">{Icon.telegram}</span> Telegram
            </a>
          </p>
        </article>

        <div className="prose copyright">
          <span className="op50 small">
            © 2026 cy6su ·{" "}
            <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
              {lang === "en" ? "source" : "исходники"}
            </a>
          </span>
        </div>
      </main>
    </>
  );
}
