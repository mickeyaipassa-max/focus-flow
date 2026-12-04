import type { Metadata } from "next";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import OmCase from "./OmCase";
import Resultaten from "./Resultaten";
import Segmenten from "./Segmenten";
import Snelkoppelingen from "./Snelkoppelingen";
import SlotCta from "./SlotCta";
import Vervolgstappen from "./Vervolgstappen";
import Werkwijze from "./Werkwijze";

export const metadata: Metadata = {
  title: "RocketSourcers – Voor welke functies zoeken jullie volgend jaar opnieuw?",
  robots: { index: false, follow: false, nocache: true },
};

/** Campagne V1 — Landingspagina (Desktop), Figma "Home" 11872:2. */
export default function RSCampagnePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Snelkoppelingen />
        <Segmenten />
        <Resultaten />
        <Werkwijze />
        <OmCase />
        <SlotCta />
        <Vervolgstappen />
      </main>
      <Footer />
    </>
  );
}
