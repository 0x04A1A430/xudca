import { Link, useParams } from "react-router-dom";
import { COPY, NOTES } from "../content";
import { formatDate, readingTime, useI18n } from "../lib";
import { Icon } from "../components/ui";
import NotFound from "./NotFound";

export default function Note() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const note = NOTES.find((n) => n.slug === slug);

  if (!note) return <NotFound />;

  return (
    <article className="enter note">
      <Link className="back mono" to="/notes">
        <span className="back-icon">{Icon.arrow}</span>
        {t(COPY.notes.back)}
      </Link>

      <h1 className="page-title">{t(note.title)}</h1>
      <p className="note-meta mono">
        {formatDate(note.date, lang)} · {readingTime(t(note.body))} {t(COPY.notes.minutes)}
      </p>

      <p className="lead small">{t(note.lead)}</p>

      <div className="prose">
        {t(note.body).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
