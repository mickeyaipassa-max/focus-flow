import { CONTAINER, GLAS_LICHT, H2, VERLOOP, asset } from "./stijl";

const STAPPEN = [
  {
    nr: "01",
    titel: "Zoekvraag bepalen",
    tekst:
      "We stemmen het profiel met jullie af en brengen in kaart waar relevante professionals werken. Reacties uit de markt helpen om de search bij te sturen.",
    icoon: "→",
    actief: false,
  },
  {
    nr: "02",
    titel: "Benaderen",
    tekst:
      "Onze sourcers verkennen interesse en ambities. Klopt de timing nog niet, dan houden we gericht contact voor een volgende kans.",
    icoon: "→",
    actief: true,
  },
  {
    nr: "03",
    titel: "Voortbouwen",
    tekst:
      "Bij een nieuwe vacature kijken we eerst wie al bekend is en opnieuw relevant kan zijn. Waar nodig zoeken we nieuwe professionals.",
    icoon: "↻",
    actief: false,
  },
];

export default function Werkwijze() {
  return (
    <section
      id="werkwijze"
      className="relative overflow-hidden bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] pb-[clamp(72px,5.76vw,121px)] pt-[clamp(72px,7.14vw,150px)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1100px]:block">
        <div className="absolute left-1/2 top-0 h-full w-[2100px] -translate-x-1/2">
          <div className="absolute left-[-500px] top-[300px] size-[1400px]">
            <div className="absolute inset-[-3.57%]">
              <img src={asset("werkwijze-boog-1.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
          <div className="absolute left-[-300px] top-[500px] size-[1000px]">
            <div className="absolute inset-[-2%]">
              <img src={asset("werkwijze-boog-2.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} relative flex flex-col items-center`}>
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-[10px] rounded-full border border-solid border-white/95 bg-white/60 px-4 py-2">
            <img src={asset("feather-users.svg")} alt="" width={14} height={14} className="size-[14px]" />
            <span className="text-base font-semibold leading-[normal]">Zo werkt de samenwerking</span>
          </div>
          <div className="flex flex-col items-center">
            <h2 className={`${H2} max-w-[1361px] leading-[0.96] tracking-[-0.02em]`}>
              <span className="block">Sourcing georganiseerd</span>
              <span className="block text-[#fc682e]">rond jullie team</span>
            </h2>
            <p className="max-w-[1131px] text-[clamp(17px,0.95vw,20px)] leading-[1.55] text-[rgba(29,29,29,0.72)]">
              Samen bepalen we welk werk RocketSourcers overneemt en waar jullie
              team het proces oppakt.
            </p>
          </div>
        </div>

        <ol className="mt-[clamp(48px,4.5vw,94px)] flex w-full max-w-[1134px] flex-col gap-6 min-[1100px]:flex-row">
          {STAPPEN.map((s) => (
            <li
              key={s.nr}
              className={`flex flex-1 flex-col gap-6 rounded-[36px] p-[34px] backdrop-blur-[20px] ${GLAS_LICHT} ${
                s.actief ? "bg-white/65" : "bg-white/[0.39]"
              }`}
            >
              <div className="flex items-center justify-between whitespace-nowrap leading-[normal]">
                <span
                  className={`text-[44px] font-bold tracking-[-0.03em] ${s.actief ? "text-[#fc682e]" : ""}`}
                >
                  {s.nr}/
                </span>
                <span className="text-sm font-medium text-[rgba(29,29,29,0.55)]">Stap {s.nr}</span>
              </div>
              <div className="flex flex-1 flex-col gap-[14px]">
                <h3 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.02em]">{s.titel}</h3>
                <p className="text-base leading-[1.55] text-[rgba(29,29,29,0.72)]">{s.tekst}</p>
              </div>
              <div className="flex items-center justify-between">
                <span
                  aria-hidden
                  className={`flex size-[52px] items-center justify-center rounded-full text-xl font-semibold leading-[normal] ${
                    s.actief ? `${VERLOOP} text-white` : "border-2 border-solid border-[#1d1d1d]"
                  }`}
                >
                  {s.icoon}
                </span>
                <span
                  aria-hidden
                  className={`text-[40px] font-bold leading-[normal] ${s.actief ? "text-[#fc682e]" : ""}`}
                >
                  ✱
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div
          className={`mt-[clamp(32px,3vw,63px)] flex w-full max-w-[1134px] flex-col items-stretch gap-7 rounded-[36px] bg-white/[0.39] p-[34px] backdrop-blur-[20px] min-[900px]:flex-row min-[900px]:items-center ${GLAS_LICHT}`}
        >
          <div className="flex flex-1 flex-col items-start gap-3">
            <span className="flex items-center gap-2 rounded-full bg-[rgba(252,104,46,0.16)] px-3 py-[6px] text-[13px] font-semibold leading-[normal] text-[#fc682e]">
              <img src={asset("feather-clipboard.svg")} alt="" width={14} height={14} className="size-[14px]" />
              RocketSourcers
            </span>
            <h3 className="text-[24px] font-semibold leading-[normal] tracking-[-0.01em]">
              RocketSourcers bereidt voor
            </h3>
            <p className="text-[15px] leading-[1.55] text-[rgba(29,29,29,0.72)]">
              We dragen geïnteresseerde kandidaten voor. Afhankelijk van de
              afspraken verzorgen we ook cv-screening en gespreksplanning.
            </p>
          </div>
          <span
            aria-hidden
            className={`flex size-[72px] shrink-0 items-center justify-center self-center rounded-full text-[28px] font-bold leading-[normal] text-white shadow-[0_10px_30px_rgba(252,104,46,0.45)] max-[899px]:rotate-90 ${VERLOOP}`}
          >
            →
          </span>
          <div className="flex flex-1 flex-col items-start gap-3">
            <span className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-[6px] text-[13px] font-semibold leading-[normal]">
              <img src={asset("feather-message.svg")} alt="" width={14} height={14} className="size-[14px]" />
              Jullie team
            </span>
            <h3 className="text-[24px] font-semibold leading-[normal] tracking-[-0.01em]">
              Jullie team voert de gesprekken
            </h3>
            <p className="text-[15px] leading-[1.55] text-[rgba(29,29,29,0.72)]">
              Recruiters voeren de selectiegesprekken, stemmen af met
              vacaturehouders en begeleiden de selectie en aanname.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
