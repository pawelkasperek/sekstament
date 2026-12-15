import Link from "next/link";
import { Mdx } from "./Mdx";
import { fmtDate, type Meta } from "@/lib/content";

export function Article({ meta, content, back }: { meta: Meta; content: string; back: [string, string] }) {
  return (
    <article className="page article">
      <Link href={back[0]} className="back">← {back[1]}</Link>
      <header className="page-head">
        <p className="kicker">{fmtDate(meta.date)}{meta.tag ? ` · ${meta.tag}` : ""}</p>
        <h1>{meta.title}</h1>
        {meta.draft && <p className="draft-banner">Wersja robocza — tekst do redakcji autora.</p>}
      </header>
      <div className="prose"><Mdx source={content} /></div>
    </article>
  );
}
