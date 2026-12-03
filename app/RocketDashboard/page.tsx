import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rocket Dashboard",
  robots: { index: false, follow: false, nocache: true },
};

const MAP_ID = "1Ae0-LPPOr1unRWO6qP8gCdmCL7Dtcgfd";
const MAP_URL = `https://drive.google.com/drive/folders/${MAP_ID}`;
// De "embeddedfolderview" van Google Drive toont de map als lijst (#list) of als raster (#grid).
const EMBED_URL = `https://drive.google.com/embeddedfolderview?id=${MAP_ID}#list`;

/**
 * Rocket Dashboard: de Google Drive-map ingesloten op een volledige pagina. De map moet gedeeld staan met
 * "iedereen met de link", anders ziet een bezoeker zonder toegang een inlogscherm in plaats van de bestanden.
 * Niet geïndexeerd (zelfde aanpak als /RSmarketing).
 */
export default function RocketDashboardPage() {
  return (
    <main className="flex h-screen w-full flex-col bg-white">
      <header className="flex items-center justify-between gap-4 border-b border-[rgba(0,0,0,0.08)] px-6 py-3">
        <h1 className="text-black text-xl font-semibold leading-[1.3]">
          Rocket Dashboard
        </h1>
        <a
          href={MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0064a8] text-base underline hover:no-underline"
        >
          Openen in Google Drive
        </a>
      </header>
      <iframe src={EMBED_URL} title="Rocket Dashboard (Google Drive-map)" className="w-full flex-1 border-0" />
    </main>
  );
}
