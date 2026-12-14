import { COPY, PROJECTS } from "../content";
import { useI18n } from "../lib";
import { Chips, Icon } from "../components/ui";

export default function Projects() {
  const { t } = useI18n();

  return (
    <div className="enter">
      <h1 className="page-title">{t(COPY.projects.title)}</h1>
      <p className="lead small">{t(COPY.projects.lead)}</p>

      <ul className="projects">
        {PROJECTS.map((p) => (
          <li className="project" key={p.slug}>
            <div className="project-head">
              <a className="project-name" href={p.href} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
              <span className="project-meta mono">{p.year}</span>
            </div>
            <p className="project-detail">{t(p.detail)}</p>
            <Chips items={p.stack} />
            <a className="project-link mono" href={p.href} target="_blank" rel="noopener noreferrer">
              {t(COPY.projects.open)}
              <span className="more-icon">{Icon.arrow}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
