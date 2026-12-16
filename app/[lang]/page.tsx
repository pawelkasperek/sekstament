import Link from "next/link";
import { getAll, fmtDate } from "@/lib/content";
import { FB_URL, isLang, t, type Lang } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const d = t(lang);
  const wpisy = getAll(lang, "wpisy").slice(0, 3);
  const rozw = getAll(lang, "rozwazania");
  const tilt = [-1.2, 0.8, -0.6];
  return (
    <>
      <section className="hero">
        <p className="kicker">{d.hero.kicker}</p>
        <h1>
          <span className="h1a">{d.hero.l1}</span>
          <em className="h1b">
            {d.hero.l2}
            <svg className="squiggle" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden>
              <path d="M4 16 C 40 2, 70 24, 110 12 S 180 2, 220 14 S 300 24, 340 10 S 385 6, 396 12" />
            </svg>
          </em>
        </h1>
        <p className="lead">{d.hero.lead}</p>
        <div className="hero-cta">
          <a className="btn" href={FB_URL} rel="noopener">{d.hero.fb} ↗</a>
          <Link className="btn alt" href={`/${lang}/ksiazka/`}>{d.hero.book}</Link>
        </div>
        <span className="hand note">{d.hero.note}</span>
      </section>

      <section className="blk pytania" id="pytania">
        <h2><span className="hand">{d.q.hand}</span> {d.q.title}</h2>
        <p className="section-lead">{d.q.lead}</p>
        <div className="pytania-list">
          {d.q.items.map(([q, a], i) => (
            <details key={q} open={i === 0} style={{ ["--r" as string]: `${tilt[i]}deg` }}>
              <summary><span className="num">0{i + 1}</span>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="blk fbband">
        <div className="fb-card">
          <p className="kicker">{d.fbBand.kicker}</p>
          <h2>{d.fbBand.title}</h2>
          <p>{d.fbBand.text}</p>
          <a className="btn" href={FB_URL} rel="noopener">{d.fbBand.cta} ↗</a>
        </div>
      </section>

      <section className="blk wpisy-sek">
        <div className="sek-head">
          <h2>{d.posts.title}</h2>
          <Link href={`/${lang}/wpisy/`} className="more">{d.posts.all}</Link>
        </div>
        {wpisy.length === 0 && (
          <p className="empty">
            {d.posts.empty} <a href={FB_URL} rel="noopener">Facebook ↗</a>
          </p>
        )}
        <div className="kartki">
          {wpisy.map((w, i) => (
            <Link key={w.slug} href={`/${lang}/wpisy/${w.slug}/`} className={`kartka k${i}`}>
              <small>{fmtDate(w.date, d.locale)}{w.tag ? ` · ${w.tag}` : ""}</small>
              <h3>{w.title}</h3>
              <p>{w.excerpt}</p>
              <span className="hand">{d.posts.read}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="blk ksiazka-teaser">
        <div className="okladka" aria-hidden><span>{d.book.cover}</span></div>
        <div>
          <p className="kicker">{d.book.kicker}</p>
          <h2>{d.book.title}</h2>
          <p className="lead">{d.book.text}</p>
          <div className="hero-cta">
            <Link className="btn" href={`/${lang}/ksiazka/`}>{d.book.cta}</Link>
            <a className="btn alt" href={FB_URL} rel="noopener">Facebook ↗</a>
          </div>
        </div>
      </section>

      <section className="blk rozw-teaser">
        <p className="kicker">{d.essays.kicker}</p>
        <h2>{d.essays.title}</h2>
        <p className="lead">{d.essays.text}</p>
        <ul>
          {rozw.map((r) => (
            <li key={r.slug}><Link href={`/${lang}/rozwazania/${r.slug}/`}>{r.title} <span>→</span></Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
