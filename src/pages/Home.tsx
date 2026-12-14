import { Link } from "react-router-dom";
import { COPY, LINKS, NOTES, PROJECTS } from "../content";
import { formatDate, useI18n } from "../lib";
import { Chips, Icon, MagicLink, SectionHead } from "../components/ui";

export default function Home() {
  const { t, lang } = useI18n();
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <div className="enter">
      <section className="hero">
        <span className="status">
          <i />
          {t(COPY.home.status)}
        </span>
        <h1 className="title">cy6su</h1>
        <p className="role mono">{t(COPY.role)}</p>
        <p className="lead">{t(COPY.home.lead)}</p>
        <p className="sub">{t(COPY.home.sub)}</p>
        <div className="cta">
          <a className="btn" href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
            {t(COPY.home.contactCta)}
            <span className="btn-icon">{Icon.arrow}</span>
          </a>
          <a className="btn ghost mono" href={LINKS.mail}>
            myaaq@yandex.ru
          </a>
        </div>
      </section>

      <SectionHead>{t(COPY.home.focusTitle)}</SectionHead>
      <div className="focus-grid">
        {COPY.home.focus.map((item, i) => (
          <div className="focus-card" key={i}>
            <span className="focus-index mono">0{i + 1}</span>
            <h3>{t(item.title)}</h3>
            <p>{t(item.text)}</p>
          </div>
        ))}
      </div>

      <SectionHead
        aside={
          <Link className="more" to="/projects">
            {t(COPY.home.allProjects)}
            <span className="more-icon">{Icon.arrow}</span>
          </Link>
        }
      >
        {t(COPY.home.projectsTitle)}
      </SectionHead>
      <ul className="rows">
        {featured.map((p) => (
          <li className="row" key={p.slug}>
            <div className="row-head">
              <a className="row-title" href={p.href} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
              <span className="row-meta mono">{p.year}</span>
            </div>
            <p className="row-text">{t(p.summary)}</p>
            <Chips items={p.stack.slice(0, 4)} />
          </li>
        ))}
      </ul>

      <SectionHead
        aside={
          <Link className="more" to="/notes">
            {t(COPY.home.allNotes)}
            <span className="more-icon">{Icon.arrow}</span>
          </Link>
        }
      >
        {t(COPY.home.notesTitle)}
      </SectionHead>
      <ul className="rows">
        {NOTES.map((n) => (
          <li className="row" key={n.slug}>
            <div className="row-head">
              <Link className="row-title" to={`/notes/${n.slug}`}>
                {t(n.title)}
              </Link>
              <span className="row-meta mono">{formatDate(n.date, lang)}</span>
            </div>
            <p className="row-text">{t(n.lead)}</p>
          </li>
        ))}
      </ul>

      <SectionHead>{t(COPY.home.contactTitle)}</SectionHead>
      <p className="lead small">{t(COPY.home.contactText)}</p>
      <p>
        <MagicLink href={LINKS.telegram} img={LINKS.avatar}>
          @cy6su
        </MagicLink>{" "}
        ·{" "}
        <MagicLink href={LINKS.mail} external={false}>
          myaaq@yandex.ru
        </MagicLink>{" "}
        ·{" "}
        <MagicLink href={LINKS.github} img={LINKS.avatar}>
          github/0x04A1A430
        </MagicLink>
      </p>
    </div>
  );
}
