import Link from "next/link";
import { getAll, fmtDate, asset } from "@/lib/content";

const pytania = [
  ["Jak mówić o pragnieniach?", "Można zacząć od jednego zdania o sobie. „Ciekawi mnie…”, „Lubię, kiedy…” albo „Chcę o czymś porozmawiać”. To otwiera miejsce na odpowiedź drugiej osoby."],
  ["Jak rozmawiać o granicach?", "Proste pytania pomagają ustalić, na co obie osoby mają ochotę. „Czy to ci odpowiada?” można zadać w każdej chwili. Każda osoba może też zmienić zdanie."],
  ["Co buduje bliskość?", "Czasem wystarczy nazwać to, czego brakuje. Więcej czasu razem, czułości albo przestrzeni tylko dla siebie. Jedno konkretne pytanie może pomóc zrozumieć, czego potrzebuje druga osoba."],
];

export default function Home() {
  const wpisy = getAll("wpisy").slice(0, 3);
  const rozw = getAll("rozwazania");
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="kicker">seksualność · bliskość · granice</p>
          <h1>
            Czego
            <em>pragniesz?</em>
          </h1>
          <p className="lead">O tym, co nas ciekawi, co nas zbliża i jak o tym rozmawiać — bez wstydu i bez pośpiechu.</p>
          <div className="hero-cta">
            <a className="btn" href="#pytania">Zacznij od pytań</a>
            <Link className="btn ghost" href="/rozwazania/">Czytaj rozważania</Link>
          </div>
          <span className="hand arrow-note">tu zaczyna się rozmowa ↘</span>
        </div>
        <figure className="hero-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/sekstament-hero.webp")} alt="" width={960} height={1200} />
          <span className="tape" aria-hidden />
          <div className="sticker" aria-hidden>
            <svg viewBox="0 0 120 120">
              <defs><path id="c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text><textPath href="#c">szczerze · czule · dobrowolnie · </textPath></text>
            </svg>
            <b>18+</b>
          </div>
        </figure>
      </section>

      <section className="pytania" id="pytania">
        <h2><span className="hand">trzy</span> pytania o bliskość</h2>
        <p className="section-lead">Trzy punkty wyjścia do rozmowy o tym, czego chcemy, na co się zgadzamy i czego potrzebujemy od siebie nawzajem.</p>
        <div className="pytania-list">
          {pytania.map(([q, a], i) => (
            <details key={q} open={i === 0} style={{ ["--r" as string]: `${[-1.2, 0.8, -0.6][i]}deg` }}>
              <summary><span className="num">0{i + 1}</span>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wpisy-sek">
        <div className="sek-head">
          <h2>Z <em>profilu</em></h2>
          <Link href="/wpisy/" className="more">wszystkie wpisy →</Link>
        </div>
        <div className="kartki">
          {wpisy.map((w, i) => (
            <Link key={w.slug} href={`/wpisy/${w.slug}/`} className={`kartka k${i}`}>
              <small>{fmtDate(w.date)}{w.tag ? ` · ${w.tag}` : ""}</small>
              <h3>{w.title}</h3>
              <p>{w.excerpt}</p>
              <span className="hand">czytaj dalej</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ksiazka-teaser">
        <div className="okladka" aria-hidden>
          <span>okładka<br />wkrótce</span>
        </div>
        <div>
          <p className="kicker">w przygotowaniu</p>
          <h2>Książka</h2>
          <p className="lead">Opis, fragmenty i linki do zakupu pojawią się tutaj. Miejsce jest już przygotowane.</p>
          <Link className="btn" href="/ksiazka/">Strona książki</Link>
        </div>
      </section>

      <section className="rozw-teaser">
        <div className="bang" aria-hidden />
        <p className="kicker">rozważania</p>
        <h2>Sekstament i&nbsp;Wielki Wybuch</h2>
        <p className="lead">Dłuższe teksty o tym, skąd to słowo, i o tym, co wspólnego z pragnieniem ma rozszerzający się Wszechświat.</p>
        <ul>
          {rozw.map((r) => (
            <li key={r.slug}>
              <Link href={`/rozwazania/${r.slug}/`}>
                {r.title} <span>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
