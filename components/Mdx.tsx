import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { t, type Lang } from "@/lib/i18n";

export function Mdx({ source, lang }: { source: string; lang: Lang }) {
  const Notatka = ({ children }: { children: ReactNode }) => (
    <aside className="notatka">
      <span className="notatka-label">{t(lang).article.aside}</span>
      {children}
    </aside>
  );
  const Cytat = ({ children, kto }: { children: ReactNode; kto?: string }) => (
    <blockquote className="cytat">
      {children}
      {kto && <cite>— {kto}</cite>}
    </blockquote>
  );
  const Pytanie = ({ children }: { children: ReactNode }) => <p className="pytanie">{children}</p>;
  return <MDXRemote source={source} components={{ Notatka, Cytat, Pytanie }} />;
}
