import Link from "next/link";
import { getAll, fmtDate } from "@/lib/content";

export const metadata = { title: "Rozważania" };

export default function Rozwazania() {
  const items = getAll("rozwazania");
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker">dłuższe formy</p>
        <h1>Rozważania</h1>
        <p className="lead">Eseje o słowie „sekstament”, o pragnieniu i o tym, co mogą nam powiedzieć kosmologia i język.</p>
      </header>
      <ol className="eseje">
        {items.map((r, i) => (
          <li key={r.slug}>
            <Link href={`/rozwazania/${r.slug}/`}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <small>{fmtDate(r.date)}{r.draft ? " · szkic" : ""}</small>
                <strong>{r.title}</strong>
                <em>{r.excerpt}</em>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
