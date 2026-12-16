import type { Metadata } from "next";
import { Fraunces, Caveat, Instrument_Sans } from "next/font/google";
import { Header, Footer } from "@/components/Chrome";
import { Backdrop } from "@/components/Backdrop";
import { locales, isLang, t, type Lang } from "@/lib/i18n";
import "../globals.css";

const serif = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--f-serif", axes: ["opsz", "SOFT"], style: ["normal", "italic"] });
const hand = Caveat({ subsets: ["latin", "latin-ext"], variable: "--f-hand" });
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = t(isLang(lang) ? lang : "pl");
  return {
    title: { default: d.meta.title, template: "%s · Sekstament" },
    description: d.meta.desc,
    alternates: { languages: { pl: "/pl/", en: "/en/" } },
  };
}

// ustawia motyw przed pierwszym renderem (bez błysku): zapis użytkownika, inaczej ustawienie systemu
const themeScript = `try{var m=localStorage.getItem('theme');if(!m)m=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=m}catch(e){document.documentElement.dataset.theme='dark'}`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  return (
    <html lang={lang} className={`${serif.variable} ${hand.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Backdrop />
        <a className="skip" href="#tresc">{t(lang).skip}</a>
        <Header lang={lang} />
        <main id="tresc">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
