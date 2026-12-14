import { useEffect, useRef, useState } from "react";
import { COPY, LINKS } from "./content";
import InkField from "./InkField";
import { LangIcon, type LangKey } from "./icons";
import { useLang, useTheme } from "./lib";

const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
    />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M21.9 4.3 18.9 19c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.7-7.9c.4-.3-.1-.5-.6-.2L6.9 12.9 2.2 11.4c-1-.3-1-1 .2-1.5l18-7c.8-.3 1.6.2 1.5 1.4Z"
    />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
    </g>
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowUpIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The headline breathes: the weight axis follows the pointer across the column. */
function useWeightOnPointer(target: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    let wanted = 800;
    let current = 800;
    let raf = 0;

    const tick = () => {
      current += (wanted - current) * 0.16;
      if (Math.abs(wanted - current) < 0.4) current = wanted;
      el.style.setProperty("--wght", current.toFixed(1));
      if (current !== wanted) raf = requestAnimationFrame(tick);
      else raf = 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / (rect.height * 6)));
      wanted = 620 + x * 220 - y * 60;
      start();
    };

    const onLeave = () => {
      wanted = 800;
      start();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [target]);
}

export default function App() {
  const [dark, setDark] = useTheme();
  const [lang, setLang] = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [iconOnly, setIconOnly] = useState(false);
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useWeightOnPointer(heading);

  const toggleTheme = () => {
    const commit = () => setDark(!dark);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
  };

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText("@cy6su");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    document.documentElement.dataset.js = "on";
    const onScroll = () => setScrolled(window.scrollY > 400);
    const onResize = () => setIconOnly(window.innerWidth < 760);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (reduce) {
      items.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      items.forEach((el) => io.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const t = <T,>(pair: { ru: T; en: T }) => pair[lang];

  return (
    <>
      <InkField />
      <div className="page">
        <header className="site-header">
          <a className="logo" href="#top" aria-label={COPY.name}>
            <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
              <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="7" className="ring" />
              <path d="M50 16v34l24 17" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" className="hand" />
            </svg>
          </a>

          <nav className="nav" aria-label="Links">
            <div className="spacer" />
            <div className="right">
              <button type="button" className="lang" onClick={() => setLang(lang === "ru" ? "en" : "ru")} aria-label={t(COPY.lang)}>
                {lang === "ru" ? "EN" : "RU"}
              </button>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                {!iconOnly && <span>GitHub</span>}
              </a>
              <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
                <TelegramIcon />
                {!iconOnly && <span>Telegram</span>}
              </a>
              <button type="button" className="theme" onClick={toggleTheme} aria-label={dark ? t(COPY.themeAlt) : t(COPY.theme)}>
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </nav>
        </header>

        <main id="top" className="main">
          <div className="prose head">
            <h1 className="enter-early" ref={heading}>
              {COPY.name}
            </h1>
          </div>

          <article>
            <div className="prose enter">
              <p className="lead">{t(COPY.intro)}</p>
              <p className="lead-in">{t(COPY.projectsLead)}</p>
              <ul className="projects">
                {t(COPY.projects).map((p) => (
                  <li className="reveal" key={p.name}>
                    <LangIcon lang={p.lang as LangKey} />
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.name}
                    </a>
                    <span className="note">{p.note}</span>
                    <span className="meta">
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path
                          d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {p.stars}
                    </span>
                  </li>
                ))}
              </ul>
              <p>{t(COPY.craft)}</p>
              <hr />
              <p>{t(COPY.findMe)}</p>
              <p className="social">
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon /> GitHub
                </a>
                <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
                  <TelegramIcon /> Telegram
                </a>
              </p>
              <p className="write">
                <span>{t(COPY.orWrite).split("@cy6su")[0]}</span>
                <button type="button" className={copied ? "handle copied" : "handle"} onClick={copyHandle} aria-label={t(COPY.copy)}>
                  @cy6su
                  <span className="copied-flag" aria-live="polite">
                    {copied ? t(COPY.copied) : ""}
                  </span>
                </button>
              </p>
            </div>
          </article>

          <div className="prose copyright">
            <span className="small muted">© 2026 cy6su</span>
            <span className="small muted">
              <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
                {t(COPY.source)}
              </a>
            </span>
          </div>
        </main>

        <button
          type="button"
          className={scrolled ? "to-top shown" : "to-top"}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title={t(COPY.toTop)}
          aria-label={t(COPY.toTop)}
        >
          <ArrowUpIcon />
        </button>
      </div>
    </>
  );
}
