# DESIGN — Sekstament (wersja 2)

Dokument opisuje decyzje projektowe portalu: zasady, tokeny, komponenty, motywy, tło, wielojęzyczność i strukturę treści.

## 1. Cel i ton

Portal ma robić dwie rzeczy naraz:
1. **Promować ideę profilu na Facebooku**: rozmowę o seksualności, pragnieniu, granicach i bliskości. Facebook jest głównym wezwaniem do działania (przycisk w nagłówku, w hero i w osobnym czerwonym bloku „społeczność”).
2. **Promować książkę** o tej tematyce: osobna sekcja na stronie głównej, podstrona z opisem i linkami oraz dopisek o ogłoszeniu premiery na Facebooku.

Ton jest ludzki, ciepły i bezpośredni. Mówimy jak osoba, nie jak instytucja: krótkie zdania, pytania, odręczne dopiski. Bez wstydu i bez pośpiechu.

## 2. Zasady „human design”

Interpretacja: projekt skoncentrowany na człowieku, a nie szablonowy. Nie dotyczy systemu Human Design z astrologii.

- **Organiczne kształty zamiast prostokątów.** Karty i przyciski mają nierówne, „blobowe” zaokrąglenia (`--blob`, `--blob2`). Przyciski zmieniają kształt po najechaniu.
- **Ręka obecna na stronie.** Dopiski w kroju Caveat, odręczne podkreślenie pod słowem „pragniesz?” (rysuje się przy wejściu), lekko przekrzywione karty i notatki „na marginesie”.
- **Duża, ekspresyjna typografia.** Nagłówek hero jest ogromny, w dwóch liniach, z przesunięciem i przechyleniem.
- **Asymetria i lekki bałagan.** Karty mają różne kąty, a po najechaniu prostują się.
- **Czytelność ponad efekt.** Kontrast tekstu spełnia WCAG AA w obu motywach. Efekty są dodatkiem i da się je wyłączyć (patrz 8).
- **Mówimy w pierwszej osobie** i zadajemy pytania, które da się zacząć od „ja”.

## 3. Motywy

Dwa motywy przełączane przyciskiem obok wyboru języka. Wybór jest zapisywany w `localStorage` (`theme`). Bez zapisu obowiązuje ustawienie systemu (`prefers-color-scheme`). Atrybut `data-theme` na `<html>` ustawia mały skrypt przed pierwszym renderem (bez błysku) i ponownie przy zmianie języka.

| Token | Dark (czerń + srebro) | Light (srebro + czerń) |
| --- | --- | --- |
| `--bg` / `--bg2` | `#0b0a0b` / `#1b1719` | `#b3b7be` / `#e6e9ed` |
| `--fg` | `#eeecec` (srebrna biel) | `#141213` (czerń) |
| `--muted` | `#b4b0b3` | `#484a50` |
| `--red` (akcent, duży tekst) | `#c8274a` (wiśnia) | `#8e1028` (ciemna wiśnia) |
| `--red-ink` (mały tekst) | `#e0607a` | `#8e1028` |
| `--red-solid` (przyciski) | `#9b1230` | `#8e1028` |
| `--glass` | `rgba(24,20,22,.62)` | `rgba(255,255,255,.58)` |
| `--line` | `rgba(215,215,222,.17)` | `rgba(20,18,19,.2)` |

Barwy wiodące to **czerń i srebro**. Czerwień jest **wiśniowa** (głębsza, mniej jaskrawa niż czerwień z wersji 1) i pełni rolę akcentu: przyciski, kluczowe słowo nagłówka, blok „społeczność”, wstęgi tła. Nie używamy różu.

Motyw dark: głęboka czerń ze srebrnymi smugami i dyskretną wiśniową poświatą. Motyw light: srebrne tło z czarnym tekstem, grafitowo-białymi wstęgami i wiśnią tylko w drobnych akcentach (nagłówek, przyciski, ramki pytań).

## 4. Tło

Tła nie tworzy obraz. To komponent `components/Backdrop.tsx`: pojedynczy `<canvas>` na całą stronę, `position: fixed`, pod treścią.

- Rysuje **7 falistych wstęg** („jedwab”), **4 miękkie poświaty** i **28 iskier** unoszących się w górę. Ruch jest ok. 2,7× szybszy niż w pierwszej wersji tła, a całość „oddycha” (pulsuje) w rytmie ok. 4 s.
- **Lekkość:** rozdzielczość 40% okna (rozciągnięta CSS-em i rozmyta `blur(22px)`), około 35 klatek/s, bez bibliotek, bez żadnych plików obrazów.
- **Motyw:** kolory wstęg i poświat są brane z aktualnego motywu (obserwator `data-theme`). W dark wstęgi są wiśniowe na czerni, a co trzecia jest srebrna i słabsza. W light dominują grafitowe i białe (połysk) wstęgi na srebrze, a wiśniowa jest tylko jedna, jako akcent.
- **Oszczędność:** animacja pauzuje, gdy karta jest ukryta. Przy `prefers-reduced-motion` rysowana jest jedna klatka statyczna.

## 5. Typografia

| Rola | Krój | Użycie |
| --- | --- | --- |
| Nagłówki i lead | **Fraunces** (szeryfowy, wariant „SOFT”, kursywa) | h1–h3, lead, cytaty |
| Odręczny akcent | **Caveat** | dopiski, numery pytań, etykiety notatek, kickery |
| Treść i UI | **Instrument Sans** | akapity, menu, przyciski |

Podzbiory `latin` i `latin-ext`, więc polskie znaki są obsłużone. Rozmiary nagłówków są płynne (`clamp()`).

## 6. Komponenty

- **Header:** po lewej przełącznik języka (flagi PL/GB) i obok niego przełącznik motywu. Dalej logo (odchylone o 2°) i menu: Wpisy, Rozważania, Książka, Facebook. Na telefonie menu zjeżdża do osobnej linii.
- **Przełącznik języka:** link do tej samej podstrony w drugim języku (`/pl/…` ↔ `/en/…`), zapamiętywany w `localStorage` (`lang`). Flagi to inline SVG, bo emoji flag nie renderuje się na Windowsie.
- **Przełącznik motywu:** suwak z ikoną księżyca/słońca. Ma `aria-label` zależny od stanu.
- **Blok szklany (`.blk`):** półprzezroczysty panel z rozmyciem tła i nierównymi narożnikami. Wszystkie sekcje strony głównej są takimi blokami.
- **Karta wpisu (`.kartka`):** lekko przekrzywiona, prostuje się po najechaniu, obramowanie robi się czerwone.
- **Pytania (`details`):** trzy rozwijane pytania o bliskość (treść z landing page).
- **Blok „społeczność”:** pełny czerwony gradient z białym przyciskiem do Facebooka.
- **Okładka książki:** czerwona okładka-zaślepka z delikatnym unoszeniem. Na jej miejsce trafi prawdziwa okładka.
- **Komponenty MDX:** `<Notatka>` (notatka „na marginesie”), `<Cytat kto="…">`, `<Pytanie>` (odręczne pytanie).

## 7. Struktura i treści

```
app/
  (root)/        „/” przekierowuje na /pl/ lub /en/ (zapamiętany język, inaczej język przeglądarki)
  [lang]/        pl | en: strona główna, wpisy, rozważania, książka
components/      Header/Footer, Controls (język, motyw), Backdrop, Mdx, Article
content/
  pl/ , en/      wpisy/*.mdx, rozwazania/*.mdx, ksiazka.mdx
lib/i18n.ts      teksty interfejsu PL/EN, stałe (adres Facebooka)
lib/content.ts   wczytywanie MDX
```

- **Teksty interfejsu** są w `lib/i18n.ts`, a **treści** w MDX per język. Slugi są takie same w obu językach, więc przełącznik języka zostaje na tej samej stronie.
- **Wpisy z Facebooka:** nowe pliki w `content/<lang>/wpisy/`. Frontmatter: `title`, `date`, `excerpt`, `tag`, `source`, `draft`.
- **Książka:** wszystkie dane i linki w `content/<lang>/ksiazka.mdx`. Puste `url` pokazuje szary przycisk „wkrótce”, wpisanie adresu włącza go.
- **Szkice:** treści z `draft: true` mają widoczną etykietę „wersja robocza” (esej o sekstamencie i Wielkim Wybuchu).

## 8. Dostępność i wydajność

- Link „Przejdź do treści”, widoczny fokus (`:focus-visible`), `lang` na `<html>` zgodny z językiem strony, `aria-current` na aktywnym języku.
- `prefers-reduced-motion`: tło statyczne, bez animacji okładki, podkreślenia i przejść.
- Brak obrazów w tle i brak bibliotek animacji. Wersja statyczna, około 100 kB JS wspólnego.
- Treści o seksualności: ton edukacyjny i poszanowanie granic, bez dosłowności.

## 9. Wdrożenie

Eksport statyczny Next.js (`output: "export"`). `npm run build:pages` buduje wersję z prefiksem repozytorium dla GitHub Pages, a workflow `.github/workflows/pages.yml` ją publikuje.

## 10. Do zrobienia

- Prawdziwe wpisy z Facebooka (profil wymaga logowania, więc nie da się ich pobrać automatycznie).
- Tytuł, opis, okładka i linki do książki.
- Własna domena i grafika Open Graph.
