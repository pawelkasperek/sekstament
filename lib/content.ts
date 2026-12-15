import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Kind = "wpisy" | "rozwazania";

export type Meta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tag?: string;
  /** skąd pochodzi treść: facebook | landing | redakcja */
  source?: string;
  /** szkic = tekst roboczy do redakcji autora */
  draft?: boolean;
};

const root = path.join(process.cwd(), "content");

export function getAll(kind: Kind): Meta[] {
  const dir = path.join(root, kind);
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

export function getOne(kind: Kind, slug: string) {
  const file = path.join(root, kind, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { meta: { slug, ...data, date: String(data.date) } as Meta, content };
}

export function getPage(name: string) {
  const { data, content } = matter(fs.readFileSync(path.join(root, `${name}.mdx`), "utf8"));
  return { data, content };
}

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
