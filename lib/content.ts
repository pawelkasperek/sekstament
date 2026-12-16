import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { locales, type Lang } from "./i18n";

export type Kind = "wpisy" | "rozwazania";

export type Meta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tag?: string;
  source?: string;
  /** szkic = tekst roboczy do redakcji autora */
  draft?: boolean;
};

const root = (lang: Lang) => path.join(process.cwd(), "content", lang);

export function getAll(lang: Lang, kind: Kind): Meta[] {
  const dir = path.join(root(lang), kind);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, "");
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return { slug, ...(data as Omit<Meta, "slug">), date: String(data.date) };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** wszystkie pary lang+slug do generateStaticParams */
export const allParams = (kind: Kind) => {
  const all = locales.flatMap((lang) => getAll(lang, kind).map((m) => ({ lang, slug: m.slug })));
  // output: "export" nie dopuszcza pustej listy — przy braku wpisów zwracamy zaślepkę (strona robi notFound)
  return all.length ? all : locales.map((lang) => ({ lang, slug: "_" }));
};

export function getOne(lang: Lang, kind: Kind, slug: string) {
  const file = path.join(root(lang), kind, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { meta: { slug, ...data, date: String(data.date) } as Meta, content };
}

export function getPage(lang: Lang, name: string) {
  const { data, content } = matter(fs.readFileSync(path.join(root(lang), `${name}.mdx`), "utf8"));
  return { data, content };
}

export const fmtDate = (d: string, locale: string) =>
  new Date(d).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
