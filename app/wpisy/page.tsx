import Link from "next/link";
import { getAll, fmtDate } from "@/lib/content";

export const metadata = { title: "Wpisy" };

export default function Wpisy() {
  const items = getAll("wpisy");
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker">z profilu na Facebooku</p>
        <h1>Wpisy</h1>
        <p className="lead">Krótkie formy, rozmowy i pytania. Każdy wpis to osobny plik MDX, który łatwo dodać albo poprawić.</p>
      </header>
      <div className="kartki wide">
        {items.map((w, i) => (
          <Link key={w.slug} href={`/wpisy/${w.slug}/`} className={`kartka k${i % 3}`}>
            <small>{fmtDate(w.date)}{w.tag ? ` · ${w.tag}` : ""}</small>
            <h3>{w.title}</h3>
            <p>{w.excerpt}</p>
            {w.draft && <em className="draft">wersja robocza</em>}
          </Link>
        ))}
      </div>
    </div>
  );
}
