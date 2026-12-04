import { CONTAINER, GLAS_LICHT, H2, VERLOOP, asset } from "./stijl";

const KAARTEN = [
  {
    nummer: "01",
    titel: "Rijksdiensten & uitvoeringsorganisaties",
    tekst:
      "Werven jullie IT- en informatiespecialisten voor meerdere directies tegelijk? Wij benaderen ze actief, zodat jullie team de gesprekken kan voeren.",
    chips: ["Informatiebeveiliging", "Informatiebeheer", "IT-architectuur"],
    achtergrond: "bg-white/[0.42]",
    actief: false,
  },
  {
    nummer: "02",
    titel: "Gemeenten & provincies",
    tekst:
      "Steeds opnieuw op zoek naar privacy-, data- of informatiespecialisten? We bouwen een netwerk dat klaarstaat, ook voor samenwerkingsorganisaties.",
    chips: ["Privacy & AVG", "Data & BI", "Informatiehuishouding"],
    achtergrond: "bg-white/60",
    actief: true,
  },
  {
    nummer: "03",
    titel: "Waterschappen & infra",
    tekst:
      "Moeten de volgende projecten snel bemand zijn? We houden contact met technische en digitale specialisten, zodat jullie niet bij nul beginnen.",
    chips: ["Assetmanagement", "Procestechnologie", "Digitalisering"],
    achtergrond: "bg-white/[0.42]",
    actief: false,
  },
];

export default function Segmenten() {
  return (
    <section
      id="segmenten"
      className="relative overflow-hidden bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] pb-[clamp(96px,11vw,231px)] pt-[clamp(72px,7.14vw,150px)]"
    >
      {/* Decoratieve laag: ontworpen op een 2100px breed canvas, gecentreerd */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1100px]:block">
        <div className="absolute left-1/2 top-0 h-full w-[2100px] -translate-x-1/2">
          <div className="absolute left-[937px] top-[104px] h-[1080px] w-[1213px] overflow-hidden">
            <img
              src={asset("segmenten-foto.png")}
              alt=""
              className="absolute top-0 h-full max-w-none"
              style={{ left: "-58.22%", width: "158.24%" }}
            />
          </div>
          <div className="absolute left-[980px] top-[-260px] size-[1500px]">
            <div className="absolute inset-[-3.33%]">
              <img src={asset("segmenten-boog-1.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
          <div className="absolute left-[1180px] top-[-80px] size-[1200px]">
            <div className="absolute inset-[-1.67%]">
              <img src={asset("segmenten-boog-2.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
          <div className="absolute left-[700px] top-[800px] h-[280px] w-[700px]">
            <div className="absolute inset-[-50%_-20%]">
              <img src={asset("segmenten-gloed.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} relative flex flex-col items-center gap-12`}>
        <div className="flex w-full max-w-[1150px] flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-[10px] rounded-full border border-solid border-white bg-white/60 px-4 py-2">
            <img src={asset("search.svg")} alt="" width={14} height={14} className="size-[14px]" />
            <span className="text-base font-semibold leading-[normal]">Herkenbaar?</span>
          </div>
          <h2 className={`${H2} leading-[0.96] tracking-[-0.02em]`}>
            <span className="block">Elke keer weer</span>
            <span className="block text-[#fc682e]">dezelfde zoektocht?</span>
          </h2>
          <p className="max-w-[944px] text-[clamp(17px,0.95vw,20px)] leading-[1.55] text-black">
            Jullie team werft steeds opnieuw voor dezelfde specialistische functies.
            Kies jullie type organisatie en zie welke functies we vaak samen in
            beeld brengen.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-6 min-[1100px]:grid-cols-3">
          {KAARTEN.map((k) => (
            <li
              key={k.nummer}
              className={`flex min-h-[500px] flex-col justify-between rounded-[36px] p-9 backdrop-blur-[18px] min-[1100px]:h-[500px] ${GLAS_LICHT} ${k.achtergrond}`}
            >
              <div className="flex items-start justify-between whitespace-nowrap">
                <p className="text-sm font-medium leading-[1.4] text-[rgba(29,29,29,0.55)]">
                  Functiegroep {k.nummer} /<br />
                  Publieke sector
                </p>
                <a href="#sourcinggesprek" className="text-[15px] font-semibold leading-[normal]">
                  +Bespreek
                </a>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-[34px] font-semibold leading-[1.15] tracking-[-0.02em]">
                  {k.titel}
                </h3>
                <p className="text-[17px] leading-[1.55] text-[rgba(29,29,29,0.72)]">
                  {k.tekst}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {k.chips.map((c) => (
                    <li
                      key={c}
                      className="whitespace-nowrap rounded-full border border-solid border-[rgba(29,29,29,0.12)] bg-white/[0.55] px-[14px] py-2 text-[13px] font-medium leading-[normal]"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <a
                  href="#sourcinggesprek"
                  aria-label={`Bespreek ${k.titel}`}
                  className={`flex size-14 items-center justify-center rounded-full text-[22px] font-semibold leading-[normal] ${
                    k.actief
                      ? `${VERLOOP} text-white`
                      : "border-2 border-solid border-[#1d1d1d] text-[#1d1d1d]"
                  }`}
                >
                  →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
