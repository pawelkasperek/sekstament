import { getAll, getOne } from "@/lib/content";
import { Article } from "@/components/Article";

export const dynamicParams = false;
export const generateStaticParams = () => getAll("wpisy").map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta } = getOne("wpisy", slug);
  return { title: meta.title, description: meta.excerpt };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, content } = getOne("wpisy", slug);
  return <Article meta={meta} content={content} back={["/wpisy/", "Wszystkie wpisy"]} />;
}
