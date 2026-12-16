import Link from "next/link";
import { Mdx } from "./Mdx";
import { fmtDate, type Meta } from "@/lib/content";
import { t, type Lang } from "@/lib/i18n";

export function Article({ lang, meta, content, kind }: { lang: Lang; meta: Meta; content: string; kind: "wpisy" | "rozwazania" }) {
  const d = t(lang);
  return (
    <article className="page article">
      <Link href={`/${lang}/${kind}/`} className="back">
        ← {kind === "wpisy" ? d.article.backPosts : d.article.backEssays}
      </Link>
      <header className="page-head">
        <p className="kicker">{fmtDate(meta.date, d.locale)}{meta.tag ? ` · ${meta.tag}` : ""}</p>
        <h1>{meta.title}</h1>
        {meta.draft && <p className="draft-banner">{d.article.draft}</p>}
      </header>
      <div className="prose"><Mdx source={content} lang={lang} /></div>
    </article>
  );
}
