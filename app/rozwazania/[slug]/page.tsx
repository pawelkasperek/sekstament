import { getAll, getOne } from "@/lib/content";
import { Article } from "@/components/Article";

export const dynamicParams = false;
export const generateStaticParams = () => getAll("rozwazania").map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta } = getOne("rozwazania", slug);
  return { title: meta.title, description: meta.excerpt };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, content } = getOne("rozwazania", slug);
  return <Article meta={meta} content={content} back={["/rozwazania/", "Wszystkie rozważania"]} />;
}
