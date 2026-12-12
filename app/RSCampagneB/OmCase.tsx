import { CONTAINER_WIDE, asset, donkerVerloop } from "./stijl";

const TAGS = ["Sourcing as a Service", "2 vaste sourcers", "Werken in het recruitmentsysteem van het OM"];

const CASE_URL = "https://rocketsourcers.nl";

const MEER = [
  {
    naam: "ThermoSolutions",
    tekst:
      "We zochten en belden kandidaten, screenden cv’s en planden afspraken. De interne recruiter kon de gesprekken voeren.",
    link: "Bekijk de ThermoSolutions-case",
    href: `${CASE_URL}/case/thermo-solutions`,
  },
  {
    naam: "Connex",
    tekst:
      "Samen scherpten we de functie-eisen en zoekstrategie aan op basis van marktfeedback. Ondertussen groeit een eigen talentpool voor toekomstige vacatures.",
    link: "Bekijk de Connex-case",
    href: `${CASE_URL}/case/connex`,
  },
];

/** Verloophoek van de donkere kaart per Figma-frame (2100 / 1440 / 1240). */
const HOEKEN = [
  { hoek: 148.833, zicht: "hidden min-[1800px]:block" },
  { hoek: 146.267, zicht: "hidden min-[1440px]:max-[1799px]:block" },
  { hoek: 144.699, zicht: "block min-[1440px]:hidden" },
] as const;

function CaseLink({ children, href }: { children: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="flex min-h-14 w-full items-center justify-center gap-[10px] rounded-full bg-linear-to-r from-[#ee7203] to-[#d93b09] px-4 py-[18px] text-base font-semibold leading-[normal] text-white transition-opacity hover:opacity-90 min-[720px]:inline-flex min-[720px]:min-h-0 min-[720px]:w-auto min-[720px]:justify-start min-[720px]:whitespace-nowrap min-[720px]:rounded-none min-[720px]:bg-none min-[720px]:p-0 min-[720px]:text-[17px] min-[720px]:text-[#fc682e] min-[720px]:hover:underline min-[720px]:hover:opacity-100"
    >
      {children}
      <img src={asset("arrow-link.svg")} alt="" width={20} height={20} className="hidden size-5 min-[720px]:block" />
    </a>
  );
}

export default function OmCase() {
  return (
    <section id="om-case" className="bg-white py-12 min-[720px]:py-[72px]">
      <div className={`${CONTAINER_WIDE} flex flex-col gap-10 min-[720px]:gap-16`}>
        <div className="flex flex-col items-center gap-4 text-center min-[720px]:items-start min-[720px]:text-left">
          <p className="flex items-center gap-[10px] rounded-full border border-solid border-white/95 bg-linear-to-r from-[#ee7203] to-[#d93b09] px-4 py-2 text-xs font-semibold leading-[normal] text-white min-[720px]:text-base">
            <img src={asset("feather-briefcase-wit.svg")} alt="" width={14} height={14} className="size-[14px]" />
            In de praktijk
          </p>
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#fc682e] min-[720px]:leading-[1.05] min-[720px]:tracking-[-0.01em]">
            <span className="block text-black">RocketSourcers als onderdeel</span>
            <span className="block">van het recruitmentteam</span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-6">
          <div className="flex w-full max-w-[800px] flex-col items-start gap-8">
            <h3 className="w-full text-lg font-bold leading-[normal] text-[#1d1d1d] min-[720px]:text-[34px]">
              Zo werkt het bij het Openbaar Ministerie
            </h3>
            <p className="w-full text-center text-sm leading-[1.5] text-[rgba(29,29,29,0.72)] min-[720px]:text-left min-[720px]:text-base min-[720px]:leading-[1.6]">
              RocketSourcers nam de actieve marktbenadering op zich, werkte in het
              recruitmentsysteem van het Openbaar Ministerie, sloot aan bij
              teamoverleggen en volgde uitnodigingen en gespreksopvolging. De
              recruiters van het OM voerden de selectiegesprekken.
            </p>
          </div>

          <div className="flex w-full flex-col gap-8 min-[1000px]:flex-row">
            <div className="relative flex flex-col gap-[47px] self-stretch overflow-clip rounded-[32px] bg-black p-[56px] max-[999px]:p-8 min-[1000px]:w-[620px] min-[1000px]:shrink-0">
              {HOEKEN.map((h) => (
                <div
                  key={h.hoek}
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 ${h.zicht}`}
                  style={{ backgroundImage: donkerVerloop(h.hoek) }}
                />
              ))}
              <div aria-hidden className="pointer-events-none absolute left-[360px] top-[-260px] size-[520px]">
                <div className="absolute inset-[-26.92%]">
                  <img src={asset("om-glow.svg")} alt="" className="block size-full max-w-none" />
                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2">
                <p className="text-[26px] font-semibold leading-[normal] text-[rgba(255,255,255,0.72)]">Ruim</p>
                <p className="text-[56px] font-black uppercase leading-[0.95] tracking-[-2.16px] text-[#ee7203] min-[720px]:text-[72px]">
                  3 jaar
                </p>
                <p className="text-base font-semibold leading-[1.3] text-white">
                  samenwerking met het Openbaar Ministerie
                </p>
              </div>
              <ul className="relative flex flex-wrap content-start gap-2">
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

            <div className="flex min-w-0 flex-1 flex-col items-start gap-8">
              <figure className="flex w-full flex-col gap-7 rounded-3xl bg-[#fffaf3] p-6 min-[720px]:p-11">
                <span aria-hidden className="text-[80px] font-black leading-[0.6] text-[#fc682e]">
                  “
                </span>
                <blockquote className="text-sm font-medium leading-[1.5] text-[#1d1d1d] min-[720px]:text-base min-[720px]:leading-[1.55]">
                  Door de afspraken die we met RocketSourcers hebben, beschikken we
                  standaard over 2 sourcers die voor ons aan het werk zijn. We
                  hebben een vast contactpersoon en hebben veelal dagelijks contact
                  over welke vacatures het meest urgent zijn.
                </blockquote>
                <figcaption className="flex flex-col gap-1 leading-[normal]">
                  <span className="text-sm font-bold text-[#1d1d1d] min-[720px]:text-[17px]">Nienke van Abeelen</span>
                  <span className="text-sm leading-6 text-[rgba(29,29,29,0.72)] min-[720px]:text-base">
                    Manager Recruitment, Openbaar Ministerie
                  </span>
                </figcaption>
              </figure>
              <CaseLink href={`${CASE_URL}/case-om`}>Bekijk de OM-case</CaseLink>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 min-[900px]:flex-row">
          {MEER.map((c) => (
            <article
              key={c.naam}
              className="flex min-w-0 flex-1 flex-col items-start gap-4 self-stretch overflow-clip rounded-3xl border border-solid border-[#e4e4e4] p-6 min-[720px]:p-10"
            >
              <p className="text-sm font-semibold uppercase leading-[normal] tracking-[0.84px] text-[#fc682e]">
                Ook in de praktijk
              </p>
              <h3 className="text-lg font-bold leading-[normal] text-[#1d1d1d] min-[720px]:text-[28px]">{c.naam}</h3>
              <p className="text-sm leading-[1.5] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">{c.tekst}</p>
              <CaseLink href={c.href}>{c.link}</CaseLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
