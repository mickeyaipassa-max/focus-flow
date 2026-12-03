import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rocket Dashboard",
  robots: { index: false, follow: false, nocache: true },
};

const RAPPORT_ID = "4ccb0814-3205-453f-a95f-9a702937ad59";
const PAGINA_ID = "TlJ0C";
const RAPPORT_URL = `https://lookerstudio.google.com/reporting/${RAPPORT_ID}/page/${PAGINA_ID}`;
// Zelfde adres als de insluitcode van Google (lookerstudio.google.com stuurt hier toch naartoe door).
const EMBED_URL = `https://datastudio.google.com/embed/reporting/${RAPPORT_ID}/page/${PAGINA_ID}`;

/**
 * Rocket Dashboard: het Looker Studio-rapport (voorheen Data Studio) ingesloten op een volledige pagina.
 * Insluiten staat aan in het rapport (de insluitcode komt van Google zelf); het rapport moet voor de
 * bezoeker zichtbaar zijn (gedeeld met "iedereen met de link" of met zijn Google-account); anders ziet die een
 * foutmelding of inlogscherm. Niet geïndexeerd (zelfde aanpak als /RSmarketing).
 */
export default function RocketDashboardPage() {
  return (
    <main className="flex h-screen w-full flex-col bg-white">
      <header className="flex items-center justify-between gap-4 border-b border-[rgba(0,0,0,0.08)] px-6 py-3">
        <h1 className="text-black text-xl font-semibold leading-[1.3]">Rocket Dashboard</h1>
        <a
          href={RAPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0064a8] text-base underline hover:no-underline"
        >
          Openen in Looker Studio
        </a>
      </header>
      <iframe
        src={EMBED_URL}
        title="Rocket Dashboard (Looker Studio-rapport)"
        className="w-full flex-1 border-0"
        allowFullScreen
        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </main>
  );
}
