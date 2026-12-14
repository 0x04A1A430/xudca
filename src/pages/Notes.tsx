import { Link } from "react-router-dom";
import { COPY, NOTES } from "../content";
import { formatDate, readingTime, useI18n } from "../lib";

export default function Notes() {
  const { t, lang } = useI18n();

  return (
    <div className="enter">
      <h1 className="page-title">{t(COPY.notes.title)}</h1>
      <p className="lead small">{t(COPY.notes.lead)}</p>

      <ul className="rows notes-list">
        {NOTES.map((n) => (
          <li className="row" key={n.slug}>
            <div className="row-head">
              <Link className="row-title" to={`/notes/${n.slug}`}>
                {t(n.title)}
              </Link>
              <span className="row-meta mono">{formatDate(n.date, lang)}</span>
            </div>
            <p className="row-text">{t(n.lead)}</p>
            <span className="row-meta mono">
              {readingTime(t(n.body))} {t(COPY.notes.minutes)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
