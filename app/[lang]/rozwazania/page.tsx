import Link from "next/link";
import { getAll, fmtDate } from "@/lib/content";
import { isLang, t, type Lang } from "@/lib/i18n";

export default async function Rozwazania({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const d = t(lang);
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker">{d.pages.essays.kicker}</p>
        <h1>{d.pages.essays.title}</h1>
        <p className="lead">{d.pages.essays.lead}</p>
      </header>
      <ol className="eseje">
        {getAll(lang, "rozwazania").map((r, i) => (
          <li key={r.slug}>
            <Link href={`/${lang}/rozwazania/${r.slug}/`}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <small>{fmtDate(r.date, d.locale)}{r.draft ? ` · ${d.article.draftShort}` : ""}</small>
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
