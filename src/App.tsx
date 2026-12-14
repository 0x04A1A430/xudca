import { useEffect, useRef, useState } from "react";
import { COPY, LINKS, PROJECTS } from "./content";
import type { Lang } from "./lib";
import { useLang, useTheme } from "./lib";

function useReadProgress() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const total = box.height - window.innerHeight;
      const seen = Math.min(Math.max(-box.top, 0), Math.max(total, 1));
      el.style.setProperty("--read", (total > 0 ? seen / total : 1).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

function useClock(lang: Lang) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return new Intl.DateTimeFormat(lang === "ru" ? "ru-RU" : "en-GB", {
    timeZone: "Asia/Dubai",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
}

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();
  const main = useReadProgress();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section"));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("seen", entry.isIntersecting);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);
  const clock = useClock(lang);
  const t = (r: Record<Lang, string>) => r[lang];

  return (
    <div className="page">
      <header className="masthead">
        <a className="wordmark" href="#top">
          cy6su<span className="wordmark-full">.</span>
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

      <main id="top" ref={main as React.RefObject<HTMLElement>}>
        <section className="hero">
          <h1>{t(COPY.hero.title)}</h1>
          <p className="lead">{t(COPY.hero.lead)}</p>
          <p className="hero-foot">
            <a className="action" href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
              {t(COPY.hero.action)}
            </a>
          </p>
          <p className="signed">{t(COPY.hero.signed)}</p>
          <p className="handnote">{t(COPY.hero.note)}</p>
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
          <p className="handnote">{t(COPY.contact.signature)}</p>
        </section>
      </main>

      <footer className="colophon">
        <span>© 2026 cy6su</span>
        <span className="clock">
          {t(COPY.footer.clock)} {clock}
        </span>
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
