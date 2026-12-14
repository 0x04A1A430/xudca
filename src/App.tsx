import type { ReactNode } from "react";
import { COPY, LINKS, PROJECTS } from "./content";
import type { Lang } from "./lib";
import { useLang, useTheme } from "./lib";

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
    <a className="magic" href={href} target="_blank" rel="noopener noreferrer">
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

const projectIcon: Record<string, ReactNode> = {
  terminal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z" />
      <path d="M7 10l2.5 2L7 14M12.5 14.5H17" />
    </svg>
  ),
  train: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3.5" width="14" height="13" rx="3" />
      <path d="M5 11h14M9 20l-1.5 2M15 20l1.5 2" />
      <circle cx="9" cy="14" r=".9" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r=".9" fill="currentColor" stroke="none" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5c3 0 5 2.1 5 4.8 0 3.6-5 10.2-5 10.2S7 11.9 7 8.3c0-2.7 2-4.8 5-4.8Z" />
      <circle cx="12" cy="8.2" r="1.9" />
      <path d="M5 21h14" />
    </svg>
  ),
  note: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V6.5l10-2v11" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 20.5 7.5v9L12 21 3.5 16.5v-9L12 3Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
    </svg>
  ),
};

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();
  const t = (r: Record<Lang, string>) => r[lang];

  return (
    <>
      <a className="me" href={LINKS.github} target="_blank" rel="noopener noreferrer" title="cy6su">
        <img src="https://github.com/0x04A1A430.png" alt="cy6su" width={72} height={72} />
      </a>

      <header className="nav">
        <nav className="right">
          <a href="#projects">{t(COPY.projectsTitle)}</a>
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
        <div className="prose head">
          <h1 className="slide-enter-50">cy6su</h1>
        </div>

        <article className="prose slide-enter-content">
          <p>{COPY.intro[lang]}</p>
          <p>
            <MagicLink href={LINKS.remnawave} icon="https://github.com/0x04A1A430.png">
              x1lagent
            </MagicLink>{" "}
            <MagicLink href={LINKS.konduktor} icon="https://github.com/0x04A1A430.png">
              Journey.
            </MagicLink>
            <br />
            {COPY.stack[lang]}
          </p>
        </article>

        <section className="projects">
          <h2 id="projects">{t(COPY.projectsTitle)}</h2>
          <div className="grid">
            {PROJECTS.map((p) => (
              <a className="card" key={p.name} href={p.href} target="_blank" rel="noopener noreferrer">
                <span className="card-icon">{projectIcon[p.icon]}</span>
                <span className="card-body">
                  <span className="card-title">{p.name}</span>
                  <span className="card-note">{t(p.note)}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="prose foot">
          <hr />
          <p className="op50">{t(COPY.findMe)}</p>
          <p className="social">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <span className="ico">{Icon.github}</span> GitHub
            </a>
            <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
              <span className="ico">{Icon.telegram}</span> Telegram
            </a>
          </p>
          <p className="op50 small copyright">
            © 2026 cy6su ·{" "}
            <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
              {lang === "en" ? "source" : "исходники"}
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
