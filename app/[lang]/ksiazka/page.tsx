import { getPage } from "@/lib/content";
import { Mdx } from "@/components/Mdx";
import { FB_URL, isLang, t, type Lang } from "@/lib/i18n";

type L = { label: string; url: string; note?: string };

export default async function Ksiazka({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const d = t(lang);
  const { data, content } = getPage(lang, "ksiazka");
  const links = (data.links ?? []) as L[];
  return (
    <div className="page ksiazka">
      <header className="page-head">
        <p className="kicker">{data.status}</p>
        <h1>{data.title}</h1>
        <p className="lead">{data.tagline}</p>
      </header>
      <div className="ksiazka-grid">
        <div className="okladka big" aria-label={d.bookPage.cover}><span>{d.bookPage.cover}</span></div>
        <div>
          <div className="prose"><Mdx source={content} lang={lang} /></div>
          <h2 className="links-h">{d.bookPage.where}</h2>
          <ul className="links">
            {links.map((l) => (
              <li key={l.label}>
                {l.url ? (
                  <a href={l.url} rel="noopener">{l.label} <span>↗</span></a>
                ) : (
                  <span className="off">{l.label} <em>{l.note ?? d.bookPage.soon}</em></span>
                )}
              </li>
            ))}
          </ul>
          <p className="fb-note">{d.bookPage.fbNote} <a href={FB_URL} rel="noopener">{d.bookPage.fbCta} ↗</a></p>
        </div>
      </div>
    </div>
  );
}
