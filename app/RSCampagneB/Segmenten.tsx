import { CONTAINER, asset } from "./stijl";
import styles from "./Segmenten.module.css";

const KAARTEN = [
  {
    titel: "Rijksdiensten & uitvoerders",
    tekst:
      "Werven jullie IT- en informatiespecialisten voor meerdere directies tegelijk? Wij benaderen die professionals actief en houden het contact warm, zodat jullie team niet bij elke directie opnieuw hoeft te beginnen.",
    chips: ["Informatiebeveiliging", "Informatiebeheer", "IT-architectuur", "Adviseur informatievoorziening"],
    knop: "Bespreek jullie IT-functies",
    achtergrond: "bg-white/[0.42]",
  },
  {
    titel: "Gemeenten & provincies",
    tekst:
      "Steeds opnieuw op zoek naar privacy-, data- of informatiespecialisten? Wij bouwen een netwerk dat klaarstaat, zodat jullie bij de volgende vacature weten wie er al in beeld is.",
    chips: ["Privacy & AVG", "Data & BI", "Informatiehuishouding", "Data steward"],
    knop: "Bespreek jullie privacy- en datarollen",
    achtergrond: "bg-white/60",
  },
  {
    titel: "Waterschappen & infra",
    tekst:
      "Moeten de volgende projecten snel bemand zijn? We houden contact met technische en digitale specialisten, zodat jullie niet bij nul beginnen.",
    chips: ["Assetmanagement", "Procestechnologie", "Digitalisering", "Specialist procesautomatisering"],
    knop: "Bespreek jullie technische projecten",
    achtergrond: "bg-white/[0.42]",
  },
];

/**
 * Decoratieve laag per Figma-frame: een canvas dat op de viewport gecentreerd
 * staat, met foto (x, y, b, h) en twee bogen (x, y, maat).
 */
const DECOR = [
  {
    canvas: 2100,
    zicht: "hidden min-[1800px]:block",
    foto: [937, 19, 1213, 1080],
    b1: [980, -260, 1500],
    b2: [1180, -80, 1200],
  },
  {
    canvas: 1440,
    zicht: "hidden min-[1440px]:max-[1799px]:block",
    foto: [592, 84, 882, 786],
    b1: [903, -208, 1028.571],
    b2: [809.14, -80, 822.857],
  },
  {
    canvas: 1240,
    zicht: "hidden min-[1240px]:max-[1439px]:block",
    foto: [509.78, 84, 759.75, 676.83],
    b1: [777.58, -208, 885.714],
    b2: [696.76, -80, 708.571],
  },
] as const;

export default function Segmenten() {
  return (
    <section
      id="segmenten"
      className="relative overflow-hidden bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] py-12 min-[720px]:py-[72px]"
    >
      {DECOR.map((d) => (
        <div
          key={d.canvas}
          aria-hidden
          className={`pointer-events-none absolute inset-0 overflow-hidden ${d.zicht}`}
        >
          <div className="absolute left-1/2 top-0 h-full -translate-x-1/2" style={{ width: d.canvas }}>
            <div
              className="absolute overflow-hidden"
              style={{ left: d.foto[0], top: d.foto[1], width: d.foto[2], height: d.foto[3] }}
            >
              {/* Foto (2400 x 1351) in lagen, zodat raket en rook los kunnen bewegen */}
              <div className="absolute top-0 h-full" style={{ left: "-58.22%", width: "158.24%" }}>
                <img
                  src={asset("segmenten-wolken-wit.png")}
                  alt=""
                  className={`absolute max-w-none ${styles.wolkWit}`}
                  style={{ left: "45.0833%", top: "60.6959%", width: "54.9167%", height: "39.3041%" }}
                />
                <img
                  src={asset("segmenten-wolken-blauw.png")}
                  alt=""
                  className={`absolute max-w-none ${styles.wolkBlauw}`}
                  style={{ left: "45.0833%", top: "60.6959%", width: "54.9167%", height: "39.3041%" }}
                />
                <div
                  className={`absolute ${styles.vlucht}`}
                  style={{ left: "81.9167%", top: "4.7372%", width: "10.1667%", height: "61.2879%" }}
                >
                  <img
                    src={asset("segmenten-uitlaat.png")}
                    alt=""
                    className={`absolute max-w-none ${styles.uitlaat}`}
                    style={{ left: "24.1803%", top: "46.0145%", width: "55.3279%", height: "53.9855%" }}
                  />
                  <img
                    src={asset("segmenten-raket.png")}
                    alt=""
                    className="absolute left-0 top-0 max-w-none"
                    style={{ width: "100%", height: "46.1353%" }}
                  />
                </div>
              </div>
            </div>
            <div className="absolute" style={{ left: d.b1[0], top: d.b1[1], width: d.b1[2], height: d.b1[2] }}>
              <div className="absolute inset-[-3.33%]">
                <img src={asset("segmenten-boog-1.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
            <div className="absolute" style={{ left: d.b2[0], top: d.b2[1], width: d.b2[2], height: d.b2[2] }}>
              <div className="absolute inset-[-1.67%]">
                <img src={asset("segmenten-boog-2.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className={`${CONTAINER} relative flex flex-col items-center gap-8 min-[720px]:gap-12`}>
        {/* Kop: 1150px breed, gecentreerd op de kolom (steekt bij 800px aan beide kanten even ver uit) */}
        <div className="flex w-[1150px] max-w-[calc(100vw-48px)] flex-col items-center gap-4 text-center">
          <p className="flex items-center gap-[10px] rounded-full border border-solid border-white bg-white/60 px-4 py-2 text-xs font-semibold leading-[normal] text-[#1d1d1d] min-[720px]:text-base">
            <img src={asset("search.svg")} alt="" width={14} height={14} className="size-[14px]" />
            Herkenbaar?
          </p>
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#1d1d1d]">
            Dezelfde functies, <span className="text-[#fc682e]">steeds opnieuw dezelfde zoektocht.</span>
          </h2>
          <p className="max-w-[944px] text-sm leading-[1.4] text-black min-[720px]:text-base min-[720px]:leading-[1.55]">
            Jullie team werft steeds opnieuw voor dezelfde specialistische functies.
            Veel vacatures, weinig tijd om zelf actief de markt te benaderen: dan
            blijft sourcing liggen, raken interessante kandidaten uit beeld en begint
            de volgende zoektocht weer van voren af aan.{" "}
            <br className="hidden min-[1240px]:block" />
            Kies jullie type organisatie en zie welke functies we vaak samen in beeld brengen.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4 min-[1440px]:flex-row">
          {KAARTEN.map((k) => (
            <article
              key={k.titel}
              className={`flex min-w-0 flex-1 flex-col items-center gap-6 overflow-clip rounded-[36px] px-4 py-9 min-[720px]:items-start min-[720px]:px-6 shadow-[0_30px_60px_rgba(0,0,0,0.08)] backdrop-blur-[18px] border-[1.5px] border-solid border-white/95 ${k.achtergrond}`}
            >
              <div className="flex w-full flex-col gap-4 text-center min-[720px]:text-left">
                <ul className="flex flex-wrap content-start justify-center gap-1 min-[720px]:justify-start">
                  {k.chips.map((c) => (
                    <li
                      key={c}
                      className="whitespace-nowrap rounded-full border border-solid border-[rgba(29,29,29,0.12)] bg-white/55 px-[14px] py-2 text-[10px] font-medium leading-[normal] text-[#1d1d1d] min-[720px]:text-xs"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <h3 className="text-lg font-semibold leading-[21px] tracking-[-0.48px] text-[#1d1d1d] min-[720px]:text-2xl min-[720px]:leading-[1.15]">
                  {k.titel}
                </h3>
                <p className="text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">{k.tekst}</p>
              </div>
              <div className="mt-auto flex w-full flex-col items-center gap-[10px] leading-[normal] min-[720px]:items-start min-[720px]:whitespace-nowrap min-[1440px]:items-center">
                <a
                  href="#sourcinggesprek"
                  className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#ee7203] to-[#d93b09] py-2 pl-5 pr-4 text-center font-semibold text-white transition-opacity hover:opacity-90 min-[720px]:w-auto min-[1440px]:w-full"
                >
                  <span className="text-[15px]">{k.knop}</span>
                  <span aria-hidden className="hidden text-[22px] min-[720px]:inline">→</span>
                </a>
                <p className="text-center text-sm italic leading-6 text-black min-[720px]:text-base min-[720px]:not-italic min-[720px]:leading-[normal] min-[720px]:text-[#1d1d1d]">Vrijblijvend gesprek</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
