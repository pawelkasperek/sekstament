import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";

const Notatka = ({ children }: { children: ReactNode }) => (
  <aside className="notatka">
    <span className="notatka-label">na marginesie</span>
    {children}
  </aside>
);

const Cytat = ({ children, kto }: { children: ReactNode; kto?: string }) => (
  <blockquote className="cytat">
    {children}
    {kto && <cite>— {kto}</cite>}
  </blockquote>
);

const Pytanie = ({ children }: { children: ReactNode }) => (
  <p className="pytanie">{children}</p>
);

export function Mdx({ source }: { source: string }) {
  return <MDXRemote source={source} components={{ Notatka, Cytat, Pytanie }} />;
}
