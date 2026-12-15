import Link from "next/link";

const links = [
  ["/wpisy/", "Wpisy"],
  ["/rozwazania/", "Rozważania"],
  ["/ksiazka/", "Książka"],
] as const;

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="wordmark" aria-label="Sekstament — strona główna">
        sekstament<b>.</b>
      </Link>
      <nav aria-label="Główna">
        {links.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <a className="fb" href="https://www.facebook.com/p/Sekstament-100082817727951/" rel="noopener">
          Facebook ↗
        </a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer-big">Czego <em>pragniesz?</em></p>
      <div className="footer-row">
        <span>Sekstament · wersja testowa portalu</span>
        <a href="https://www.facebook.com/p/Sekstament-100082817727951/" rel="noopener">
          Profil na Facebooku ↗
        </a>
        <Link href="/">Na początek ↑</Link>
      </div>
    </footer>
  );
}
