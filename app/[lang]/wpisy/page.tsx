import Link from "next/link";
import { getAll, fmtDate } from "@/lib/content";
import { FB_URL, isLang, t, type Lang } from "@/lib/i18n";

export default async function Wpisy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const d = t(lang);
  return (
    <div className="page">
      <header className="page-head">
        <p className="kicker">{d.pages.posts.kicker}</p>
        <h1>{d.pages.posts.title}</h1>
        <p className="lead">{d.pages.posts.lead}</p>
      </header>
      {getAll(lang, "wpisy").length === 0 && (
        <p className="empty">
          {d.posts.empty} <a href={FB_URL} rel="noopener">Facebook ↗</a>
        </p>
      )}
      <div className="kartki wide">
        {getAll(lang, "wpisy").map((w, i) => (
          <Link key={w.slug} href={`/${lang}/wpisy/${w.slug}/`} className={`kartka k${i % 3}`}>
            <small>{fmtDate(w.date, d.locale)}{w.tag ? ` · ${w.tag}` : ""}</small>
            <h3>{w.title}</h3>
            <p>{w.excerpt}</p>
            {w.draft && <em className="draft">{d.article.draftTag}</em>}
          </Link>
        ))}
      </div>
    </div>
  );
}
