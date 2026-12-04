import { CONTAINER, EYEBROW, H2, asset, donkerVerloop } from "./stijl";

const TAGS = ["Sourcing as a Service", "2 vaste sourcers", "Werken in hun recruitmentsysteem"];

const MEER = [
  {
    naam: "ThermoSolutions",
    tekst:
      "We zochten en belden kandidaten, screenden cv’s en planden afspraken. De interne recruiter kon de gesprekken voeren.",
    link: "Lees de ThermoSolutions-case",
  },
  {
    naam: "Connex",
    tekst:
      "Samen scherpten we de functie-eisen en zoekstrategie aan op basis van marktfeedback. 45 van 53 voorgestelde kandidaten gingen door naar een interview.",
    link: "Lees de Connex-case",
  },
];

function CaseLink({ children }: { children: string }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-[10px] text-[17px] font-semibold leading-[normal] text-[#fc682e] hover:underline"
    >
      {children}
      <img src={asset("arrow-link.svg")} alt="" width={20} height={20} className="size-5" />
    </a>
  );
}

export default function OmCase() {
  return (
    <section id="om-case" className="bg-white py-[clamp(64px,6.67vw,140px)]">
      <div className={`${CONTAINER} flex flex-col gap-[clamp(40px,3.05vw,64px)]`}>
        <div className="flex flex-col gap-5">
          <p className={`${EYEBROW} text-[#fc682e]`}>Praktijkbewijs · Openbaar Ministerie</p>
          <h2 className={H2}>
            Meedraaien in het <span className="text-[#fc682e]">recruitmentteam</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8 min-[1100px]:flex-row">
          <div
            className="relative flex flex-col justify-between gap-10 self-stretch overflow-clip rounded-[32px] p-[clamp(28px,2.67vw,56px)] min-[1100px]:w-[620px] min-[1100px]:shrink-0"
            style={{ backgroundImage: donkerVerloop(134.5) }}
          >
            <div aria-hidden className="pointer-events-none absolute left-[360px] top-[-260px] size-[520px]">
              <div className="absolute inset-[-26.92%]">
                <img src={asset("om-glow.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
            <div className="relative flex flex-col gap-2">
              <p className="text-[26px] font-semibold leading-[normal] text-[rgba(255,255,255,0.72)]">Ruim</p>
              <p className="text-[clamp(88px,6.67vw,140px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#ee7203]">
                3 jaar
              </p>
              <p className="text-[28px] font-semibold leading-[1.3] text-white">
                samenwerking met het Openbaar Ministerie
              </p>
            </div>
            <ul className="relative flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="whitespace-nowrap rounded-full border border-solid border-white px-[14px] py-2 text-[15px] font-medium leading-[normal] text-white"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-1 flex-col items-start gap-8">
            <h3 className="text-[34px] font-bold leading-[normal]">De praktijk bij het OM</h3>
            <p className="text-[clamp(18px,1vw,21px)] leading-[1.6] text-[rgba(29,29,29,0.72)]">
              RocketSourcers nam de actieve marktbenadering op zich, werkte in het
              recruitmentsysteem, sloot aan bij teamoverleggen en volgde
              uitnodigingen en gespreksopvolging. Het OM voerde de
              selectiegesprekken.
            </p>
            <figure className="flex w-full flex-col gap-7 rounded-3xl bg-[#fffaf3] p-[clamp(28px,2.1vw,44px)]">
              <span aria-hidden className="text-[80px] font-black leading-[0.6] text-[#fc682e]">
                “
              </span>
              <blockquote className="text-[clamp(18px,1.05vw,22px)] font-medium leading-[1.55]">
                Door de afspraken die we met Rocketsourcers hebben, beschikken we
                standaard over 2 sourcers die voor ons aan het werk zijn. We
                hebben een vast contactpersoon en hebben veelal dagelijks contact
                over welke vacatures het meest urgent zijn.
              </blockquote>
              <figcaption className="flex flex-col gap-1 leading-[normal]">
                <span className="text-[17px] font-bold">Nienke van Abeelen</span>
                <span className="text-[15px] text-[rgba(29,29,29,0.72)]">
                  Manager Recruitment, Openbaar Ministerie
                </span>
              </figcaption>
            </figure>
            <CaseLink>Lees de volledige OM-case</CaseLink>
          </div>
        </div>

        <div className="flex flex-col gap-6 min-[900px]:flex-row">
          {MEER.map((c) => (
            <article
              key={c.naam}
              className="flex flex-1 flex-col items-start gap-4 self-stretch rounded-3xl border border-solid border-[#e4e4e4] p-10"
            >
              <p className="text-sm font-semibold uppercase leading-[normal] tracking-[0.06em] text-[#fc682e]">
                Ook in de praktijk
              </p>
              <h3 className="text-[28px] font-bold leading-[normal]">{c.naam}</h3>
              <p className="text-lg leading-[1.55] text-[rgba(29,29,29,0.72)]">{c.tekst}</p>
              <CaseLink>{c.link}</CaseLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
