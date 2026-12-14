import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { COPY, LINKS } from "../content";
import { useI18n, useTheme } from "../lib";
import { Icon, Logo } from "./ui";

export default function Layout({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useI18n();
  const [dark, setDark] = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  const nav = [
    { to: "/", label: t(COPY.nav.home), end: true },
    { to: "/projects", label: t(COPY.nav.projects) },
    { to: "/notes", label: t(COPY.nav.notes) },
    { to: "/about", label: t(COPY.nav.about) },
  ];

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="logo" to="/" aria-label="cy6su">
            <Logo />
          </Link>

          <nav className="nav">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="actions">
            <button
              className="icon-btn mono"
              onClick={() => setLang(lang === "en" ? "ru" : "en")}
              title={t(COPY.lang)}
              aria-label={t(COPY.lang)}
            >
              {lang === "en" ? "RU" : "EN"}
            </button>
            <button
              className="icon-btn"
              onClick={() => setDark(!dark)}
              title={t(COPY.theme)}
              aria-label={t(COPY.theme)}
            >
              {dark ? Icon.sun : Icon.moon}
            </button>
          </div>
        </div>
      </header>

      <main className="page">
        <div className="wrap">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span className="mono">© 2026 cy6su</span>
          <span className="footer-sep">·</span>
          <span>{t(COPY.footer.built)}</span>
          <span className="footer-gap" />
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href={LINKS.mail}>Mail</a>
          <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
            {t(COPY.footer.source)}
          </a>
        </div>
      </footer>
    </>
  );
}
