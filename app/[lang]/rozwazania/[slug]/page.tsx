import { allParams, getOne } from "@/lib/content";
import { Article } from "@/components/Article";
import { isLang, type Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => allParams("rozwazania");

type P = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const { meta } = getOne(lang as Lang, "rozwazania", slug);
  return { title: meta.title, description: meta.excerpt };
}

export default async function Page({ params }: P) {
  const { lang: raw, slug } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const { meta, content } = getOne(lang, "rozwazania", slug);
  return <Article lang={lang} meta={meta} content={content} kind="rozwazania" />;
}
