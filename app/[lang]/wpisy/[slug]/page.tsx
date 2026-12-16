import { notFound } from "next/navigation";
import { allParams, getOne } from "@/lib/content";
import { Article } from "@/components/Article";
import { isLang, type Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => allParams("wpisy");

type P = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  if (slug === "_") return {};
  const { meta } = getOne(lang as Lang, "wpisy", slug);
  return { title: meta.title, description: meta.excerpt };
}

export default async function Page({ params }: P) {
  const { lang: raw, slug } = await params;
  if (slug === "_") notFound();
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const { meta, content } = getOne(lang, "wpisy", slug);
  return <Article lang={lang} meta={meta} content={content} kind="wpisy" />;
}
