import Pil from "./Pil";
import { CONTAINER_WIDE, GLAS_LICHT, asset } from "./stijl";

const STAPPEN = [
  {
    nr: "01",
    titel: "Functiegroep in kaart brengen",
    tekst:
      "We stemmen af welke functies bij jullie steeds terugkomen en welk profiel erbij hoort. Daarna brengen we in kaart welke professionals relevant zijn, waar ze werken en of ze openstaan voor een volgende stap. Jullie weten zo waar het talent zit, ook zonder open vacature.",
  },
  {
    nr: "02",
    titel: "Persoonlijk benaderen",
    tekst:
      "Onze sourcers nemen zelf contact op, over iemands ambitie en situatie en niet over een vacature. Wat de markt terugkoppelt gebruiken we om jullie profiel en zoekstrategie scherper te maken. Jullie hoeven niet te wachten op sollicitanten.",
  },
  {
    nr: "03",
    titel: "Voortbouwen",
    tekst:
      "Klopt de timing nog niet, dan houden we gericht contact. Bij een nieuwe vacature kijken we eerst naar professionals die al in beeld zijn en zoeken we daarna pas verder. Zo bouwt iedere zoektocht voort op de vorige.",
  },
];

/**
 * Boogdecoratie per Figma-frame. Elke variant is een canvas dat op de
 * viewport gecentreerd staat; de bogen krijgen per frame eigen maten.
 *   [canvasbreedte, zichtklasse, boog1 (x, maat), boog2 (x, maat)]
 */
const BOGEN = [
  { canvas: 2100, zicht: "hidden min-[1800px]:block", b1: [-500, 1400], b2: [-300, 1000] },
  { canvas: 1440, zicht: "hidden min-[1440px]:max-[1799px]:block", b1: [-342.86, 960], b2: [-205.71, 685.714] },
  { canvas: 1240, zicht: "hidden min-[1240px]:max-[1439px]:block", b1: [-295.24, 826.667], b2: [-177.14, 590.476] },
] as const;

const STAP_KAART = `flex flex-1 flex-col gap-6 overflow-clip rounded-[36px] bg-white/65 p-6 min-[720px]:p-[34px] backdrop-blur-[20px] ${GLAS_LICHT}`;
const LABEL_KLEIN =
  "flex items-center gap-2 rounded-full bg-white/70 px-3 py-[6px] text-[13px] font-semibold leading-[normal] text-[#1d1d1d]";

export default function Werkwijze() {
  return (
    <section
      id="werkwijze"
      className="relative overflow-hidden bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] pb-16 pt-12 min-[720px]:pb-[96px] min-[720px]:pt-[72px] min-[1240px]:pb-[122px]"
    >
      {BOGEN.map((b) => (
        <div
          key={b.canvas}
          aria-hidden
          className={`pointer-events-none absolute inset-0 overflow-hidden ${b.zicht}`}
        >
          <div className="absolute left-1/2 top-0 h-full -translate-x-1/2" style={{ width: b.canvas }}>
            <div className="absolute top-[300px]" style={{ left: b.b1[0], width: b.b1[1], height: b.b1[1] }}>
              <div className="absolute inset-[-3.57%]">
                <img src={asset("werkwijze-boog-1.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
            <div className="absolute top-[500px]" style={{ left: b.b2[0], width: b.b2[1], height: b.b2[1] }}>
              <div className="absolute inset-[-2%]">
                <img src={asset("werkwijze-boog-2.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className={`${CONTAINER_WIDE} relative flex flex-col items-center gap-6`}>
        <div className="flex w-full flex-col items-center gap-4 min-[720px]:gap-6">
          <Pil className="flex items-center gap-[10px] rounded-full border border-solid border-white/95 bg-white/60 px-4 py-2">
            <img src={asset("feather-users.svg")} alt="" width={14} height={14} className="size-[14px]" />
            <span className="whitespace-nowrap text-xs font-semibold leading-[normal] min-[720px]:text-base">
              Zo werkt de samenwerking
            </span>
          </Pil>
          <div className="flex w-full flex-col items-center gap-4 text-center min-[720px]:gap-0">
            <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#1d1d1d]">
              <span className="block">Wij bouwen het netwerk.</span>
              <span className="block text-[#fc682e]">Jullie voeren de gesprekken.</span>
            </h2>
            <p className="max-w-[1131px] text-sm leading-[1.4] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">
              Samen bepalen we welk werk RocketSourcers overneemt en waar jullie
              team het proces oppakt.
            </p>
          </div>
        </div>

        <ol className="flex w-full flex-col items-stretch gap-6 min-[1000px]:flex-row min-[1000px]:items-start">
          {STAPPEN.map((s, i) => (
            <li key={s.nr} className={`${STAP_KAART} ${i > 0 ? "min-[1000px]:self-stretch" : ""}`}>
              <div className="flex items-center justify-between whitespace-nowrap leading-[normal]">
                <span className="text-[44px] font-bold tracking-[-1.32px] text-[#fc682e]">{s.nr}/</span>
                <span className="text-sm font-medium text-[rgba(29,29,29,0.55)]">Stap {s.nr}</span>
              </div>
              <div className="flex flex-1 flex-col gap-[14px]">
                <h3 className="text-lg font-semibold leading-[27.6px] tracking-[-0.6px] min-[720px]:text-[30px] min-[720px]:leading-[1.15]">{s.titel}</h3>
                <p className="text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">{s.tekst}</p>
              </div>
            </li>
          ))}
        </ol>

        <div
          className={`flex w-full flex-col items-stretch gap-7 overflow-clip rounded-[36px] bg-white/[0.39] p-6 backdrop-blur-[20px] min-[720px]:p-[34px] min-[900px]:flex-row min-[900px]:items-center ${GLAS_LICHT}`}
        >
          <div className="flex min-w-0 flex-1 flex-col items-center gap-3 text-center min-[720px]:items-start min-[720px]:text-left">
            <span className={LABEL_KLEIN}>
              <img src={asset("feather-clipboard.svg")} alt="" width={14} height={14} className="size-[14px]" />
              RocketSourcers
            </span>
            <h3 className="text-lg font-semibold leading-[27.6px] tracking-[-0.6px] min-[720px]:text-[24px] min-[720px]:leading-[normal] min-[720px]:tracking-[-0.24px]">
              Kandidaten in beeld en voorgesteld
            </h3>
            <p className="text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">
              We dragen geïnteresseerde kandidaten voor. Afhankelijk van de
              afspraken verzorgen we ook cv-screening en gespreksplanning.
            </p>
          </div>
          <span
            aria-hidden
            className={`flex size-[72px] shrink-0 items-center justify-center self-center overflow-clip rounded-full shadow-[0_10px_30px_rgba(252,104,46,0.45)] max-[899px]:rotate-90 bg-linear-to-r from-[#ee7203] to-[#d93b09]`}
          >
            <img src={asset("uitwisseling.svg")} alt="" width={28} height={28} className="size-[28px]" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-3 text-center min-[720px]:items-start min-[720px]:text-left">
            <span className={LABEL_KLEIN}>
              <img src={asset("feather-message.svg")} alt="" width={14} height={14} className="size-[14px]" />
              Jullie team
            </span>
            <h3 className="text-lg font-semibold leading-[27.6px] tracking-[-0.6px] min-[720px]:text-[24px] min-[720px]:leading-[normal] min-[720px]:tracking-[-0.24px]">
              Selectie en aanname
            </h3>
            <p className="text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">
              Recruiters voeren de selectiegesprekken, stemmen af met
              vacaturehouders en begeleiden de selectie en aanname.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
