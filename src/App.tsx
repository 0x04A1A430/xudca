import { useEffect, useState } from "react";
import type { ReactNode } from "react";

const LINKS = {
  github: "https://github.com/0x04A1A430",
  telegram: "https://t.me/cy6su",
  mail: "mailto:myaaq@yandex.ru",
  site: "https://0x04a1a430.github.io/xudca/",
  remnawave: "https://github.com/0x04A1A430/remnawave-bot",
  konduktor: "https://github.com/0x04A1A430/konduktor",
  smartpins: "https://github.com/0x04A1A430/SmartPins",
  music: "https://github.com/0x04A1A430/export-ya.music",
  heroku: "https://github.com/0x04A1A430/Heroku",
};

const PROJECTS = [
  {
    name: "remnawave-bot",
    href: LINKS.remnawave,
    meta: "Python · 2026",
    text: "Telegram bot on top of the Remnawave panel — subscriptions, nodes and users without touching the UI.",
  },
  {
    name: "konduktor",
    href: LINKS.konduktor,
    meta: "Swift · 2026",
    text: "iOS app for train car attendants: station timers, notifications and widgets that survive a shift.",
  },
  {
    name: "SmartPins",
    href: LINKS.smartpins,
    meta: "C# · 2025",
    text: "Pin any window on Windows with a hotkey, and forget it is there.",
  },
  {
    name: "export-ya.music",
    href: LINKS.music,
    meta: "JavaScript · 2025",
    text: "Scrolls a Yandex Music playlist to the end and dumps every track into a .txt file.",
  },
  {
    name: "Heroku",
    href: LINKS.heroku,
    meta: "Python · 2025",
    text: "A userbot fork I keep around — modules, plugins and too many handlers.",
  },
];

function useTheme() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, setDark] as const;
}

function MagicLink({
  href,
  children,
  img,
}: {
  href: string;
  children: ReactNode;
  img?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      className="magic"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {img ? <img src={img} alt="" loading="lazy" /> : null}
      {children}
    </a>
  );
}

const Icon = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.3-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.1-.12-.3-.52-1.48.1-3.08 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.84 0c2.22-1.5 3.2-1.19 3.2-1.19.62 1.6.22 2.78.11 3.08.75.8 1.2 1.84 1.2 3.1 0 4.43-2.71 5.4-5.28 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.3 18.9 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.4-4.9L18 6.1c.4-.3-.1-.5-.6-.2L7.2 12.3l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 2.6c.9-.3 1.6.2 1.3 1.7Z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
    </svg>
  ),
};

function Logo() {
  return (
    <a className="logo" href={LINKS.site} aria-label="cy6su">
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="41" height="41" rx="12" stroke="currentColor" strokeWidth="2.5" opacity=".35" />
        <path d="M16 16.5 32 31.5M32 16.5 16 31.5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
    </a>
  );
}

function Nav({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  return (
    <nav className="nav wrap">
      <a href="#projects" className="has-icon">
        <span className="label">Projects</span>
        <span className="icon">{Icon.projects}</span>
      </a>
      <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="has-icon">
        <span className="label">GitHub</span>
        <span className="icon">{Icon.github}</span>
      </a>
      <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" className="has-icon">
        <span className="label">Telegram</span>
        <span className="icon">{Icon.telegram}</span>
      </a>
      <a href={LINKS.mail} className="has-icon">
        <span className="label">Mail</span>
        <span className="icon">{Icon.mail}</span>
      </a>
      <button
        className="toggle has-icon"
        onClick={() => setDark(!dark)}
        aria-label="Toggle color scheme"
        title="Toggle color scheme"
      >
        <span className="icon">{dark ? Icon.sun : Icon.moon}</span>
      </button>
    </nav>
  );
}

export default function App() {
  const [dark, setDark] = useTheme();

  return (
    <div className="page">
      <Logo />
      <Nav dark={dark} setDark={setDark} />

      <main className="wrap slide-enter">
        <h1 className="title">cy6su</h1>

        <div className="prose">
          <p className="lead">
            Hey! I’m cy6su — a developer who spends most days in Python, writing
            bots, automation and small tools that do one job well.
          </p>
          <p>
            Sometimes I leave the shell: <strong>Swift</strong> when the thing
            belongs on an iPhone, <span className="mark">C#</span> when a window
            needs pinning. Based at UTC+4, open to work.
          </p>
          <p>
            Currently building{" "}
            <MagicLink href={LINKS.remnawave} img="https://github.com/0x04A1A430.png">
              remnawave-bot
            </MagicLink>{" "}
            and{" "}
            <MagicLink href={LINKS.konduktor}>konduktor</MagicLink>, and keeping
            this site{" "}
            <MagicLink href={LINKS.github} img="https://github.com/0x04A1A430.png">
              open source
            </MagicLink>
            .
          </p>
        </div>

        <h2 id="projects">Selected Projects</h2>
        <ul className="projects">
          {PROJECTS.map((p) => (
            <li className="project" key={p.name}>
              <div className="project-head">
                <a className="project-name" href={p.href} target="_blank" rel="noopener noreferrer">
                  {p.name}
                </a>
                <span className="project-meta mono">{p.meta}</span>
              </div>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>

        <footer>
          <span>© 2026 cy6su/xudca</span>
          <span className="spacer" />
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
          <a href={LINKS.mail}>Mail</a>
        </footer>
      </main>
    </div>
  );
}
