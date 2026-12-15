import { getPage } from "@/lib/content";
import { Mdx } from "@/components/Mdx";

export const metadata = { title: "Książka" };

type Link = { label: string; url: string; note?: string };

export default function Ksiazka() {
  const { data, content } = getPage("ksiazka");
  const links = (data.links ?? []) as Link[];
  return (
    <div className="page ksiazka">
      <header className="page-head">
        <p className="kicker">{data.status}</p>
        <h1>{data.title}</h1>
        <p className="lead">{data.tagline}</p>
      </header>
      <div className="ksiazka-grid">
        <div className="okladka big" aria-label="Miejsce na okładkę">
          <span>okładka<br />wkrótce</span>
        </div>
        <div>
          <div className="prose"><Mdx source={content} /></div>
          <h2 className="links-h">Gdzie kupić / przeczytać</h2>
          <ul className="links">
            {links.map((l) => (
              <li key={l.label}>
                {l.url ? (
                  <a href={l.url} rel="noopener">{l.label} <span>↗</span></a>
                ) : (
                  <span className="off">{l.label} <em>{l.note ?? "wkrótce"}</em></span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
