"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

function Flag({ lang }: { lang: Lang }) {
  return lang === "pl" ? (
    <svg viewBox="0 0 28 20" width="28" height="20" aria-hidden>
      <rect width="28" height="10" fill="#fff" /><rect y="10" width="28" height="10" fill="#dc143c" />
    </svg>
  ) : (
    <svg viewBox="0 0 60 40" width="28" height="19" aria-hidden>
      <clipPath id="g"><rect width="60" height="40" /></clipPath>
      <g clipPath="url(#g)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 60,40 M60,0 0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 60,40 M60,0 0,40" stroke="#c8102e" strokeWidth="3" />
        <path d="M30,0v40M0,20h60" stroke="#fff" strokeWidth="13" />
        <path d="M30,0v40M0,20h60" stroke="#c8102e" strokeWidth="7" />
      </g>
    </svg>
  );
}

export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname() || `/${lang}/`;
  const rest = path.replace(/^\/(pl|en)(?=\/|$)/, "") || "/";
  return (
    <div className="langs" role="group" aria-label={label}>
      {(["pl", "en"] as const).map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          lang={l}
          className={l === lang ? "on" : ""}
          aria-current={l === lang ? "true" : undefined}
          aria-label={l === "pl" ? "Polski" : "English"}
          title={l === "pl" ? "Polski" : "English"}
          onClick={() => localStorage.setItem("lang", l)}
        >
          <Flag lang={l} />
          <span>{l.toUpperCase()}</span>
        </Link>
      ))}
    </div>
  );
}

export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  // layout [lang] montuje się od nowa po zmianie języka — odtwarzamy zapisany motyw
  useLayoutEffect(() => {
    let m = localStorage.getItem("theme");
    if (m !== "light" && m !== "dark") m = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = m;
    setTheme(m as "dark" | "light");
  }, []);
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };
  return (
    <button className="theme" onClick={flip} aria-label={theme === "dark" ? toLight : toDark} title={theme === "dark" ? toLight : toDark}>
      <span className="knob" aria-hidden>
        {theme === "dark" ? (
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></g></svg>
        )}
      </span>
    </button>
  );
}
