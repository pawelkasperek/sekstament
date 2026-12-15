import type { Metadata } from "next";
import { Fraunces, Caveat, Instrument_Sans } from "next/font/google";
import { Nav, Footer } from "@/components/Chrome";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--f-serif", axes: ["opsz", "SOFT"], style: ["normal", "italic"] });
const hand = Caveat({ subsets: ["latin", "latin-ext"], variable: "--f-hand" });
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: { default: "Sekstament — Czego pragniesz?", template: "%s · Sekstament" },
  description: "Sekstament. O seksualności, pragnieniu, granicach i bliskości.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${serif.variable} ${hand.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#tresc">Przejdź do treści</a>
        <Nav />
        <main id="tresc">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
