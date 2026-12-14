import { COPY, LINKS, PROJECTS } from "./content";
import type { Lang } from "./lib";
import { useLang, useTheme } from "./lib";

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();
  const t = (r: Record<Lang, string>) => r[lang];

  return (
    <div className="page">
      <header className="masthead">
        <a className="wordmark" href="#top">
          cy6su
        </a>
        <nav className="masthead-nav">
          <a href="#work">{t(COPY.nav.work)}</a>
          <a href="#about">{t(COPY.nav.about)}</a>
          <a href="#contact">{t(COPY.nav.contact)}</a>
        </nav>
        <div className="masthead-tools">
          <button
            className="tool"
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            aria-label={lang === "en" ? "Переключить на русский" : "Switch to English"}
          >
            {lang === "en" ? "по-русски" : "in english"}
          </button>
          <button
            className="tool"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
          >
            {dark ? t(COPY.themeAlt) : t(COPY.theme)}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <h1>{t(COPY.hero.title)}</h1>
          <p className="lead">{t(COPY.hero.lead)}</p>
          <p className="hero-foot">
            <a className="action" href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
              {t(COPY.hero.action)}
            </a>
          </p>
          <p className="signed">{t(COPY.hero.signed)}</p>
        </section>

        <section className="work" id="work">
          <h2>{t(COPY.work.title)}</h2>
          <ol className="tether">
            {PROJECTS.map((p) => (
              <li className="tag" key={p.name}>
                <span className="tag-initial" aria-hidden="true">
                  {p.name[0]}
                </span>
                <h3>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                </h3>
                <p className="tech">{p.tech}</p>
                <p className="note">{t(p.note)}</p>
                <a className="tag-link" href={p.href} target="_blank" rel="noopener noreferrer">
                  {t(COPY.work.link)}
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="about" id="about">
          <h2>{t(COPY.about.title)}</h2>
          {COPY.about.body[lang].map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </section>

        <section className="contact" id="contact">
          <h2>{t(COPY.contact.title)}</h2>
          <a className="handle" href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
            @cy6su
          </a>
          <p className="note">{t(COPY.contact.note)}</p>
        </section>
      </main>

      <footer className="colophon">
        <span>© 2026 cy6su</span>
        <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
          {t(COPY.footer.source)}
        </a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </div>
  );
}
