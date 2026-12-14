import { COPY, LINKS } from "../content";
import { useI18n } from "../lib";
import { Chips, MagicLink } from "../components/ui";

const TOOLBOX = [
  "Python",
  "aiogram",
  "FastAPI",
  "SQLAlchemy",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Swift",
  "SwiftUI",
  "C#",
  ".NET 8",
  "TypeScript",
  "Linux",
];

export default function About() {
  const { t } = useI18n();

  return (
    <div className="enter">
      <h1 className="page-title">{t(COPY.about.title)}</h1>
      <p className="lead small">{t(COPY.about.lead)}</p>

      <div className="prose">
        {t(COPY.about.body).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <h2 className="sub-head">{t(COPY.about.stackTitle)}</h2>
      <Chips items={TOOLBOX} />

      <h2 className="sub-head">{t(COPY.about.elsewhere)}</h2>
      <ul className="links-list">
        <li>
          <MagicLink href={LINKS.github} img={LINKS.avatar}>
            GitHub — 0x04A1A430
          </MagicLink>
        </li>
        <li>
          <MagicLink href={LINKS.telegram} img={LINKS.avatar}>
            Telegram — @cy6su
          </MagicLink>
        </li>
        <li>
          <MagicLink href={LINKS.mail} external={false}>
            myaaq@yandex.ru
          </MagicLink>
        </li>
      </ul>

      <p className="availability">
        <span className="dot" />
        {t(COPY.about.availability)}
      </p>
    </div>
  );
}
