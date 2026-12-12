import Knop from "./Knop";
import Pil from "./Pil";
import { CONTAINER_WIDE, asset } from "./stijl";

/**
 * Veelgestelde vragen: alleen vragen waarvan het antwoord op rocketsourcers.nl
 * staat (herschreven naar "jullie"). Vragen over prijs, resultaattermijn, de
 * inhoud van de functiegroepkaart en kandidaatgegevens komen er pas bij zodra
 * het antwoord is bevestigd.
 */
const VRAGEN = [
  {
    vraag: "Is RocketSourcers een recruitmentbureau?",
    antwoord:
      "Nee. We werken als onderdeel van jullie recruitmentteam. Jullie voeren de selectiegesprekken en houden contact met vacaturehouders. Onze sourcers zoeken, benaderen en houden het contact warm.",
  },
  {
    vraag: "Wie benadert de kandidaten?",
    antwoord:
      "Onze sourcers, persoonlijk. Ze nemen contact op over iemands ambitie en situatie, niet over een vacature. Een geautomatiseerd bericht krijgt een kandidaat bij ons nooit.",
  },
  {
    vraag: "Moeten we onze werkwijze aanpassen?",
    antwoord:
      "Nee. We sluiten aan op hoe jullie al werken. Sourcers stemmen met jullie team af over functies, profielen en het gewenste proces. Waar nodig werken ze in jullie eigen recruitmentsysteem, zoals bij het Openbaar Ministerie.",
  },
  {
    vraag: "Wat gebeurt er met kandidaten die nu niet beschikbaar zijn?",
    antwoord:
      "Die hoeven niet verloren te gaan. We gebruiken eerdere gesprekken, interesse en voorkeuren om te bepalen wanneer opnieuw contact relevant is, bijvoorbeeld wanneer een nieuwe vacature opent.",
  },
  {
    vraag: "Werken jullie alleen aan openstaande vacatures?",
    antwoord:
      "Nee. We kunnen ook vooruit werken voor functiegroepen die bij jullie steeds terugkomen. Zo zijn er al relevante professionals bekend wanneer een vacature opent.",
  },
];

function Chevron() {
  return (
    <svg
      aria-hidden
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
    >
      <path d="m5 7.5 5 5 5-5" stroke="#d93b09" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Faq() {
  return (
    <section
      id="veelgestelde-vragen"
      aria-labelledby="faq-kop"
      className="bg-white py-12 min-[720px]:py-[72px] min-[1240px]:py-[96px]"
    >
      <div
        className={`${CONTAINER_WIDE} flex flex-col gap-8 min-[720px]:gap-12 min-[1240px]:grid min-[1240px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1240px]:items-start min-[1240px]:gap-16`}
      >
        <div className="flex flex-col items-center gap-4 text-center min-[720px]:items-start min-[720px]:text-left min-[1240px]:gap-6">
          <Pil className="flex items-center gap-[10px] rounded-full bg-[#fff2e9] px-4 py-2 text-xs font-semibold leading-[normal] text-[#1d1d1d] min-[720px]:text-base">
            <img src={asset("feather-message.svg")} alt="" width={14} height={14} className="size-[14px]" />
            Veelgestelde vragen
          </Pil>
          <h2
            id="faq-kop"
            className="text-[20px] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#1d1d1d] min-[720px]:text-[28px] min-[1240px]:text-[clamp(32px,3.2vw,52px)]"
          >
            Goed om te weten <span className="text-[#fc682e]">voordat jullie starten</span>
          </h2>
          <div className="hidden flex-col gap-4 min-[1240px]:flex">
            <p className="text-base leading-[1.55] text-[rgba(29,29,29,0.72)]">
              Staat jullie vraag er niet bij? Stel hem in een vrijblijvend gesprek.
            </p>
            <div>
              <Knop href="#sourcinggesprek">Bespreek jullie wervingsvraag</Knop>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 min-[1240px]:gap-0">
          <div className="border-t border-solid border-[#e4e4e4]">
            {VRAGEN.map((v) => (
              <details key={v.vraag} name="faq" className="group border-b border-solid border-[#e4e4e4]">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold leading-[1.4] text-[#1d1d1d] outline-none marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d93b09] min-[720px]:py-5 min-[720px]:text-lg [&::-webkit-details-marker]:hidden">
                  {v.vraag}
                  <Chevron />
                </summary>
                <p className="max-w-[640px] pb-5 text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:pb-6 min-[720px]:text-base min-[720px]:leading-[1.55]">
                  {v.antwoord}
                </p>
              </details>
            ))}
          </div>

          {/* Onder 1240px staat de knop onder de lijst */}
          <div className="flex flex-col items-center gap-4 text-center min-[720px]:items-start min-[720px]:text-left min-[1240px]:hidden">
            <p className="text-sm leading-[1.4] text-[rgba(29,29,29,0.72)] min-[720px]:text-base">
              Staat jullie vraag er niet bij? Stel hem in een vrijblijvend gesprek.
            </p>
            <Knop href="#sourcinggesprek" breedMobiel>
              Bespreek jullie wervingsvraag
            </Knop>
          </div>
        </div>
      </div>
    </section>
  );
}
