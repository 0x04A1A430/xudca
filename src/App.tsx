import { useEffect, useMemo, useRef, useState } from "react";
import { COPY, LINKS, META, type LangKey } from "./content";
import { LangIcon } from "./icons";
import { useLang, useTheme } from "./lib";
import { PixelRain, useKonami } from "./eggs";
import Palette, { type PaletteItem } from "./Palette";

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
      raf = current !== wanted ? requestAnimationFrame(tick) : 0;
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
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [cloned, setCloned] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [rain, setRain] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useWeightOnPointer(heading);
  useKonami(() => setRain(true));

  const t = <T,>(pair: { ru: T; en: T }) => pair[lang];

  const toggleTheme = () => {
    const commit = () => setDark(!dark);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
  };

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  };

  const copyHandle = async () => {
    if (await copy("@cy6su")) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const copyClone = async (repo: string) => {
    if (await copy(`git clone https://github.com/${repo}`)) {
      setCloned(repo);
      window.setTimeout(() => setCloned(null), 1600);
    }
  };

  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const paletteItems = useMemo<PaletteItem[]>(() => {
    const projects = COPY.projects[lang].map((project) => ({
      id: `repo-${project.name}`,
      label: project.name,
      hint: META[project.name].langName,
      run: () => window.open(`https://github.com/${META[project.name].repo}`, "_blank", "noopener"),
    }));

    return [
      ...projects,
      {
        id: "theme",
        label: t(COPY.cmdTheme),
        hint: dark ? "light" : "dark",
        run: toggleTheme,
      },
      {
        id: "lang",
        label: t(COPY.cmdLang),
        hint: lang === "ru" ? "en" : "ru",
        run: () => setLang(lang === "ru" ? "en" : "ru"),
      },
      { id: "copy", label: t(COPY.cmdCopy), run: copyHandle },
      { id: "top", label: t(COPY.cmdTop), hint: "↑", run: goTop },
      {
        id: "work",
        label: t(COPY.sectionProjects),
        run: () => document.getElementById("work")?.scrollIntoView({ block: "start" }),
      },
      {
        id: "contact",
        label: t(COPY.sectionContact),
        run: () => document.getElementById("contact")?.scrollIntoView({ block: "center" }),
      },
      {
        id: "telegram",
        label: t(COPY.cmdContact),
        hint: "@cy6su",
        run: () => window.open(LINKS.telegram, "_blank", "noopener"),
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, dark]);

  useEffect(() => {
    document.documentElement.dataset.js = "on";
    const onScroll = () => setScrolled(window.scrollY > 400);
    const onResize = () => setIconOnly(window.innerWidth < 760);
    const onKey = (event: KeyboardEvent) => {
      const typing = /^(input|textarea)$/i.test((event.target as HTMLElement)?.tagName ?? "");
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKey);

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal[data-key]"));
    const observers: IntersectionObserver[] = [];
    if (reduce) {
      setSeen(items.map((el) => el.dataset.key ?? ""));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          const fresh = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => (entry.target as HTMLElement).dataset.key ?? "");
          if (fresh.length) {
            setSeen((current) => [...current, ...fresh.filter((key) => !current.includes(key))]);
            entries.filter((entry) => entry.isIntersecting).forEach((entry) => io.unobserve(entry.target));
          }
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      items.forEach((el) => io.observe(el));
      observers.push(io);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      observers.forEach((io) => io.disconnect());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="page">
        <header className="site-header">
          <a className="wordmark" href="#top">
            {COPY.name}
          </a>

          <nav className="nav" aria-label="Links">
            <div className="spacer" />
            <div className="right">
              <button type="button" className="palette-trigger" onClick={() => setPaletteOpen(true)} aria-label={t(COPY.paletteOpen)}>
                <span>Поиск</span>
                <kbd>⌘K</kbd>
              </button>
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
              <p className="lead-in" id="work">
                {t(COPY.projectsLead)}
              </p>
              <ul className="projects">
                {COPY.projects[lang].map((project) => {
                  const meta = META[project.name];
                  const isOpen = openProject === project.name;
                  const isCopied = cloned === meta.repo;
                  return (
                    <li
                      className={`project reveal ${seen.includes(project.name) ? "in" : ""} ${isOpen ? "open" : ""}`}
                      data-key={project.name}
                      key={project.name}
                    >
                      <LangIcon lang={meta.lang as LangKey} />
                      <a className="pname" href={`https://github.com/${meta.repo}`} target="_blank" rel="noopener noreferrer">
                        {project.name}
                      </a>
                      <span className="note">{project.note}</span>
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
                        {meta.stars}
                      </span>
                      <button
                        type="button"
                        className="more"
                        aria-expanded={isOpen}
                        aria-controls={`detail-${project.name}`}
                        aria-label={`${t(COPY.details)}: ${project.name}`}
                        onClick={() => setOpenProject(isOpen ? null : project.name)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>

                      {isOpen && (
                        <div className="dossier" id={`detail-${project.name}`}>
                          <dl>
                            <div>
                              <dt>{t(COPY.language)}</dt>
                              <dd>{meta.langName}</dd>
                            </div>
                            <div>
                              <dt>{t(COPY.starsLabel)}</dt>
                              <dd>{meta.stars}</dd>
                            </div>
                            <div>
                              <dt>{t(COPY.pushed)}</dt>
                              <dd>{meta.pushed}</dd>
                            </div>
                            <div>
                              <dt>{t(COPY.license)}</dt>
                              <dd>{meta.license}</dd>
                            </div>
                          </dl>
                          <div className="dossier-actions">
                            <button type="button" className="ghost" onClick={() => copyClone(meta.repo)}>
                              {isCopied ? t(COPY.copied) : t(COPY.clone)}
                            </button>
                            <a className="ghost" href={`https://github.com/${meta.repo}`} target="_blank" rel="noopener noreferrer">
                              {t(COPY.open)}
                            </a>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p>{t(COPY.craft)}</p>
              <hr />
              <p className="write" id="contact">
                <span>{t(COPY.beforeHandle)}</span>
                <button type="button" className={copied ? "handle copied" : "handle"} onClick={copyHandle} aria-label={t(COPY.copy)}>
                  @cy6su
                  <span className="copied-flag" aria-live="polite">
                    {copied ? t(COPY.copied) : ""}
                  </span>
                </button>
                <span>{t(COPY.afterHandle)}</span>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <span>.</span>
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
          onClick={goTop}
          title={t(COPY.toTop)}
          aria-label={t(COPY.toTop)}
        >
          <ArrowUpIcon />
        </button>
      </div>

      {rain && <PixelRain onDone={() => setRain(false)} />}
      {rain && (
        <p className="egg-toast" role="status">
          {t(COPY.egg)}
        </p>
      )}

      {paletteOpen && (
        <Palette items={paletteItems} placeholder={t(COPY.palette)} empty={t(COPY.paletteEmpty)} onClose={() => setPaletteOpen(false)} />
      )}
    </>
  );
}
