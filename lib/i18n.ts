export const locales = ["pl", "en"] as const;
export type Lang = (typeof locales)[number];
export const isLang = (x: string): x is Lang => (locales as readonly string[]).includes(x);

export const FB_URL = "https://www.facebook.com/p/Sekstament-100082817727951/";

export const dict = {
  pl: {
    skip: "Przejdź do treści",
    nav: { posts: "Wpisy", essays: "Rozważania", book: "Książka", fb: "Facebook" },
    ctl: { lang: "Język", theme: "Motyw", toLight: "Włącz jasny motyw", toDark: "Włącz ciemny motyw" },
    hero: {
      kicker: "seksualność · bliskość · granice",
      l1: "Czego",
      l2: "pragniesz?",
      lead: "O tym, co nas ciekawi, co nas zbliża i jak o tym rozmawiać. Bez wstydu i bez pośpiechu.",
      fb: "Dołącz na Facebooku",
      book: "Zobacz książkę",
      note: "rozmowa toczy się codziennie ↓",
    },
    q: {
      hand: "trzy",
      title: "pytania o bliskość",
      lead: "Trzy punkty wyjścia do rozmowy o tym, czego chcemy, na co się zgadzamy i czego potrzebujemy od siebie nawzajem.",
      items: [
        ["Jak mówić o pragnieniach?", "Można zacząć od jednego zdania o sobie. „Ciekawi mnie…”, „Lubię, kiedy…” albo „Chcę o czymś porozmawiać”. To otwiera miejsce na odpowiedź drugiej osoby."],
        ["Jak rozmawiać o granicach?", "Proste pytania pomagają ustalić, na co obie osoby mają ochotę. „Czy to ci odpowiada?” można zadać w każdej chwili. Każda osoba może też zmienić zdanie."],
        ["Co buduje bliskość?", "Czasem wystarczy nazwać to, czego brakuje. Więcej czasu razem, czułości albo przestrzeni tylko dla siebie. Jedno konkretne pytanie może pomóc zrozumieć, czego potrzebuje druga osoba."],
      ],
    },
    posts: { title: "Z profilu", all: "wszystkie wpisy →", read: "czytaj dalej", empty: "Wpisy pojawią się tutaj wkrótce. Do tego czasu rozmowa toczy się na Facebooku." },
    fbBand: {
      kicker: "społeczność",
      title: "Tu się czyta. Na Facebooku się rozmawia.",
      text: "Codzienne pytania, krótkie myśli i rozmowy o seksualności, pragnieniu i granicach. Wpadnij, napisz, zapytaj.",
      cta: "Otwórz profil na Facebooku",
    },
    book: {
      kicker: "w przygotowaniu",
      title: "Książka",
      text: "To, co zaczęło się od pytań na profilu, rośnie w książkę. Opis, fragmenty i linki do zakupu pojawią się tutaj. Premierę ogłoszę jako pierwszą na Facebooku.",
      cta: "Strona książki",
      cover: "okładka wkrótce",
    },
    essays: { kicker: "rozważania", title: "Sekstament i Wielki Wybuch", text: "Dłuższe teksty o tym, skąd to słowo, i o tym, co wspólnego z pragnieniem ma rozszerzający się Wszechświat." },
    pages: {
      posts: { kicker: "z profilu na Facebooku", title: "Wpisy", lead: "Krótkie formy, rozmowy i pytania. Każdy wpis to osobny plik MDX, który łatwo dodać albo poprawić." },
      essays: { kicker: "dłuższe formy", title: "Rozważania", lead: "Eseje o słowie „sekstament”, o pragnieniu i o tym, co mogą nam powiedzieć kosmologia i język." },
    },
    article: { backPosts: "Wszystkie wpisy", backEssays: "Wszystkie rozważania", draft: "Wersja robocza — tekst do redakcji autora.", draftTag: "wersja robocza", draftShort: "szkic", aside: "na marginesie" },
    bookPage: { where: "Gdzie kupić / przeczytać", soon: "wkrótce", fbNote: "Chcesz wiedzieć pierwszy/a, gdy książka się ukaże?", fbCta: "Obserwuj na Facebooku", cover: "okładka wkrótce" },
    footer: { note: "Sekstament · wersja testowa portalu", fb: "Profil na Facebooku ↗", top: "Na początek ↑", big1: "Czego", big2: "pragniesz?" },
    locale: "pl-PL",
    meta: { title: "Sekstament — Czego pragniesz?", desc: "Sekstament. O seksualności, pragnieniu, granicach i bliskości." },
  },
  en: {
    skip: "Skip to content",
    nav: { posts: "Posts", essays: "Essays", book: "Book", fb: "Facebook" },
    ctl: { lang: "Language", theme: "Theme", toLight: "Switch to light theme", toDark: "Switch to dark theme" },
    hero: {
      kicker: "sexuality · closeness · boundaries",
      l1: "What do you",
      l2: "desire?",
      lead: "About what makes us curious, what brings us closer, and how to talk about it. No shame, no rush.",
      fb: "Join us on Facebook",
      book: "See the book",
      note: "the conversation goes on daily ↓",
    },
    q: {
      hand: "three",
      title: "questions about closeness",
      lead: "Three starting points for talking about what we want, what we agree to, and what we need from each other.",
      items: [
        ["How do we talk about desire?", "Start with a single sentence about yourself. “I’m curious about…”, “I like it when…” or “I’d like to talk about something”. It leaves room for the other person to answer."],
        ["How do we talk about boundaries?", "Simple questions help figure out what both people feel like doing. “Is this okay with you?” can be asked at any moment. Anyone can also change their mind."],
        ["What builds closeness?", "Sometimes it is enough to name what is missing: more time together, tenderness, or space just for yourself. One concrete question can help you understand what the other person needs."],
      ],
    },
    posts: { title: "From the page", all: "all posts →", read: "read on", empty: "Posts will appear here soon. Until then, the conversation happens on Facebook." },
    fbBand: {
      kicker: "community",
      title: "You read it here. You talk about it on Facebook.",
      text: "Daily questions, short thoughts and conversations about sexuality, desire and boundaries. Drop in, write, ask.",
      cta: "Open the Facebook page",
    },
    book: {
      kicker: "in the making",
      title: "The book",
      text: "What began as questions on the page is growing into a book. The description, excerpts and purchase links will appear here. The launch will be announced on Facebook first.",
      cta: "Book page",
      cover: "cover coming soon",
    },
    essays: { kicker: "essays", title: "Sekstament and the Big Bang", text: "Longer pieces on where the word comes from, and on what desire has to do with an expanding Universe." },
    pages: {
      posts: { kicker: "from the Facebook page", title: "Posts", lead: "Short pieces, conversations and questions. Every post is a separate MDX file that is easy to add or edit." },
      essays: { kicker: "longer reads", title: "Essays", lead: "Essays on the word “sekstament”, on desire, and on what cosmology and language can tell us." },
    },
    article: { backPosts: "All posts", backEssays: "All essays", draft: "Draft — text awaiting the author’s edit.", draftTag: "draft", draftShort: "draft", aside: "in the margin" },
    bookPage: { where: "Where to buy / read", soon: "soon", fbNote: "Want to be the first to know when the book comes out?", fbCta: "Follow on Facebook", cover: "cover coming soon" },
    footer: { note: "Sekstament · portal test version", fb: "Facebook page ↗", top: "Back to top ↑", big1: "What do you", big2: "desire?" },
    locale: "en-GB",
    meta: { title: "Sekstament — What do you desire?", desc: "Sekstament. On sexuality, desire, boundaries and closeness." },
  },
} as const;

export type Dict = (typeof dict)["pl"];
export const t = (lang: Lang) => dict[lang] as unknown as Dict;
