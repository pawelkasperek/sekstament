# Sekstament — portal

Next.js 15 (App Router, eksport statyczny) + treści w MDX.

## Uruchomienie

```bash
npm install
npm run dev          # http://localhost:3000
npm run build:pages  # statyczna wersja pod GitHub Pages -> ./out
```

## Treści (`content/`)

| Ścieżka | Co to |
| --- | --- |
| `content/<pl\|en>/wpisy/*.mdx` | wpisy z profilu na Facebooku |
| `content/<pl\|en>/rozwazania/*.mdx` | eseje: sekstament, Wielki Wybuch… |
| `content/<pl\|en>/ksiazka.mdx` | opis książki i linki (`links` we frontmatter) |

Frontmatter wpisu: `title`, `date` (RRRR-MM-DD), `excerpt`, `tag`, `source`, `draft`.
W MDX dostępne są komponenty `<Notatka>`, `<Cytat kto="…">`, `<Pytanie>`.

Design, motywy, tło i język: patrz [DESIGN.md](DESIGN.md).

## GitHub Pages

Workflow `.github/workflows/pages.yml` buduje i publikuje `out/`.
W repozytorium: **Settings → Pages → Source: GitHub Actions**.
Podstawowa ścieżka (`/sekstament`) jest brana z nazwy repozytorium.
