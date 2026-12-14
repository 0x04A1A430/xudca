import { Link } from "react-router-dom";
import { useI18n } from "../lib";

export default function NotFound() {
  const { lang } = useI18n();

  return (
    <div className="enter notfound">
      <p className="mono muted">404</p>
      <h1 className="page-title">
        {lang === "ru" ? "Страница не найдена" : "Page not found"}
      </h1>
      <p className="lead small">
        {lang === "ru"
          ? "Ссылка устарела или страница переехала."
          : "The link is stale or the page has moved."}
      </p>
      <p>
        <Link className="btn ghost" to="/">
          {lang === "ru" ? "На главную" : "Back home"}
        </Link>
      </p>
    </div>
  );
}
