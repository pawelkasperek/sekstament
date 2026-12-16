import Link from "next/link";
import { LangSwitch, ThemeToggle } from "./Controls";
import { FB_URL, t, type Lang } from "@/lib/i18n";

export function Header({ lang }: { lang: Lang }) {
  const d = t(lang);
  return (
    <header className="nav">
      <div className="controls">
        <LangSwitch lang={lang} label={d.ctl.lang} />
        <ThemeToggle toLight={d.ctl.toLight} toDark={d.ctl.toDark} />
      </div>
      <Link href={`/${lang}/`} className="wordmark" aria-label="Sekstament">
        sekstament<b>.</b>
      </Link>
      <nav aria-label="Menu">
        <Link href={`/${lang}/wpisy/`}>{d.nav.posts}</Link>
        <Link href={`/${lang}/rozwazania/`}>{d.nav.essays}</Link>
        <Link href={`/${lang}/ksiazka/`}>{d.nav.book}</Link>
        <a className="fb" href={FB_URL} rel="noopener">{d.nav.fb} ↗</a>
      </nav>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const d = t(lang);
  return (
    <footer className="footer">
      <p className="footer-big">{d.footer.big1} <em>{d.footer.big2}</em></p>
      <div className="footer-row">
        <span>{d.footer.note}</span>
        <a href={FB_URL} rel="noopener">{d.footer.fb}</a>
        <Link href={`/${lang}/`}>{d.footer.top}</Link>
      </div>
    </footer>
  );
}
