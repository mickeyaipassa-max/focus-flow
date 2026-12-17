import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { GgzVergoeding } from "./ggz";

export const metadata: Metadata = { title: "Geestelijke gezondheidszorg (GGZ) vergoeding" };

/*
 * Verbeterde variant van de live GGZ-vergoedingspagina, opgebouwd rond de vraag van de bezoeker:
 * eerst het antwoord, dan hoe je het regelt, dan de aanvullende verzekeringen gegroepeerd op uitkomst
 * en tot slot de details ingeklapt (op desktop en mobiel gelijk). Gebouwd met de bestaande componenten
 * en kleuren uit deze repo; er is geen Figma-ontwerp voor.
 */
export default function VergoedingNieuwPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <SiteHeader />
      <GgzVergoeding />
      <Footer />
    </div>
  );
}
