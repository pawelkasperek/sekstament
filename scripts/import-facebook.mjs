#!/usr/bin/env node
/**
 * Import wpisów z eksportu danych Facebooka (JSON) do content/<lang>/wpisy/*.mdx
 *
 * Użycie:
 *   node scripts/import-facebook.mjs <plik.json> [pl|en] [--tag=facebook]
 *
 * Eksport: Facebook → Ustawienia → „Twoje informacje na Facebooku” → „Pobierz informacje”
 * (dla Strony: Ustawienia Strony → „Pobierz informacje o Stronie”), format JSON,
 * plik z wpisami to zwykle posts/your_posts__check_ins__photos_and_videos_1.json
 * albo posts/your_page_posts_1.json.
 */
import fs from "node:fs";
import path from "node:path";

const [, , file, langArg = "pl", ...rest] = process.argv;
if (!file) {
  console.error("Użycie: node scripts/import-facebook.mjs <plik.json> [pl|en] [--tag=...]");
  process.exit(1);
}
const lang = langArg === "en" ? "en" : "pl";
const tag = (rest.find((a) => a.startsWith("--tag=")) ?? "--tag=facebook").slice(6);

// Facebook zapisuje UTF-8 jako zdekodowane latin1 („Ä\u0085” zamiast „ą”) — naprawiamy.
const fix = (s) => {
  try {
    const out = Buffer.from(s, "latin1").toString("utf8");
    return out.includes("�") ? s : out;
  } catch {
    return s;
  }
};
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "wpis";
const yaml = (s) => JSON.stringify(s);

const raw = JSON.parse(fs.readFileSync(file, "utf8"));
const posts = Array.isArray(raw) ? raw : raw.posts ?? [];
const outDir = path.join("content", lang, "wpisy");
fs.mkdirSync(outDir, { recursive: true });

let n = 0;
for (const p of posts) {
  const text = (p.data ?? []).map((d) => d.post).filter(Boolean).map(fix).join("\n\n").trim();
  if (!text || !p.timestamp) continue; // pomijamy wpisy bez tekstu (same zdjęcia)
  const date = new Date(p.timestamp * 1000).toISOString().slice(0, 10);
  const first = text.split(/\n/)[0].trim();
  const title = first.length > 70 ? first.slice(0, 67).replace(/\s+\S*$/, "") + "…" : first;
  const excerpt = text.replace(/\s+/g, " ").slice(0, 160).trim() + (text.length > 160 ? "…" : "");
  const slug = `${date}-${slugify(title)}`;
  const body = text.replace(/</g, "&lt;").replace(/\{/g, "&#123;").replace(/\}/g, "&#125;"); // bezpieczne dla MDX
  const mdx = `---\ntitle: ${yaml(title)}\ndate: ${yaml(date)}\ntag: ${yaml(tag)}\nsource: "facebook"\nexcerpt: ${yaml(excerpt)}\n---\n\n${body}\n`;
  fs.writeFileSync(path.join(outDir, `${slug}.mdx`), mdx);
  n++;
}
console.log(`Zaimportowano ${n} wpisów do ${outDir}`);
