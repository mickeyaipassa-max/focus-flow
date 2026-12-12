import type { Metadata } from "next";
import Faq from "./Faq";
import Header from "./Header";
import Hero from "./Hero";
import OmCase from "./OmCase";
import Resultaten from "./Resultaten";
import Segmenten from "./Segmenten";
import SlotCta from "./SlotCta";
import Vervolgstappen from "./Vervolgstappen";
import Werkwijze from "./Werkwijze";

export const metadata: Metadata = {
  title: "Sourcing voor publieke recruitmentteams | RocketSourcers",
  description:
    "Zoeken jullie vaak dezelfde specialisten? RocketSourcers brengt ze vooraf in kaart en houdt contact tot de timing klopt. Plan een vrijblijvend gesprek.",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * Variant B: 1-op-1 duplicaat van /RSCampagne (zie aldaar voor de Figma-bronnen).
 * Afbeeldingen blijven uit /RSCampagne/ komen (public/RSCampagne), zodat ze niet dubbel staan.
 *
 * Campagne V1 — Landingspagina (Desktop), Figma "Home": drie viewports
 * (1800+ = 11872:2, 1440–1799 = 11928:1835, 1240–1439 = 11928:1704).
 * Volgorde (contentvoorstel): herkenning, werkwijze, bewijs, cases, slot-CTA, veelgestelde vragen, formulieren.
 * De footer staat in Figma op hidden en wordt daarom niet getoond (Footer.tsx blijft staan).
 */
export default function RSCampagneBPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Segmenten />
        <Werkwijze />
        <Resultaten />
        <OmCase />
        <SlotCta />
        <Faq />
        <Vervolgstappen />
      </main>
    </>
  );
}
