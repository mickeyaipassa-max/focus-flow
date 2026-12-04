import Knop from "./Knop";
import Stage from "./Stage";
import { CONTAINER, EYEBROW, H2, VERLOOP, asset } from "./stijl";

const GLAS_DONKER =
  "absolute overflow-clip rounded-[28px] border border-solid border-white/[0.14] bg-white/[0.07] p-[30px] backdrop-blur-[15px]";
const SCHAAL = "text-[15px] font-medium leading-[normal] text-[rgba(255,255,255,0.62)]";

const FUNNEL = [
  { label: "Kandidaten met interesse", waarde: 222 },
  { label: "Voorgesteld aan het team", waarde: 53 },
  { label: "Op gesprek gekomen", waarde: 45 },
  { label: "Nieuwe collega's aangenomen", waarde: 8 },
];

export default function Resultaten() {
  return (
    <section
      id="resultaten"
      className="relative overflow-hidden bg-linear-to-b from-black via-[#160904] via-55% to-[#3a1607] pb-[clamp(72px,6.67vw,140px)] pt-[clamp(64px,5.71vw,120px)] text-white"
    >
      <div className={`${CONTAINER} flex flex-col gap-[clamp(40px,3.43vw,72px)]`}>
        <div className="flex flex-col gap-6 min-[1100px]:flex-row min-[1100px]:items-end min-[1100px]:gap-20">
          <div className="flex flex-1 flex-col gap-5">
            <p className={EYEBROW}>Ervaringen van recruitmentteams</p>
            <h2 className={H2}>
              <span className="block">Meer kandidaten aan tafel,</span>
              <span className="block text-[#fc682e]">zonder extra recruiters.</span>
            </h2>
          </div>
          <p className="text-[clamp(17px,0.95vw,20px)] leading-[1.55] min-[1100px]:w-[560px] min-[1100px]:shrink-0">
            Jullie team blijft de gesprekken voeren. Wij benaderen de markt,
            houden kandidaten warm en zorgen dat de juiste mensen op gesprek
            komen. Dit leverde dat op bij organisaties die jullie voorgingen.
          </p>
        </div>

        <Stage width={1600} height={940}>
          {/* Gloed achter de foto */}
          <div className="pointer-events-none absolute left-[560px] top-[40px] size-[620px]">
            <div className="absolute inset-[-25.81%]">
              <img src={asset("dash-gloed-1.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>

          {/* Beeld: man in stoel met twee zwevende UI-kaarten */}
          <div className="absolute left-[982px] top-[-2px] h-[246.814px] w-[428.261px] rounded-2xl bg-white p-10 drop-shadow-[2px_2px_7px_rgba(0,0,0,0.1)]">
            <img
              src={asset("dash-scherm-1.png")}
              alt="Overzicht met kandidaten en hun status: warm, in gesprek en in talentpool"
              className="aspect-[734/360] w-full object-cover"
            />
          </div>
          <div className="absolute left-[498px] top-[-40px] h-[688.207px] w-[543px]">
            <img
              src={asset("dash-foto.png")}
              alt="Recruiter achter zijn laptop in een fauteuil"
              className="size-full -scale-x-100 object-cover"
            />
          </div>
          <div className="absolute left-[458px] top-[187.96px] h-[94.909px] w-[357.438px] rounded-2xl bg-white p-4 drop-shadow-[2px_2px_7px_rgba(0,0,0,0.1)]">
            <img
              src={asset("dash-scherm-2.png")}
              alt="Melding: 3 nieuwe responses vandaag"
              className="aspect-[606/118] w-full object-cover"
            />
          </div>

          <div className="pointer-events-none absolute left-[1150px] top-[560px] size-[480px]">
            <div className="absolute inset-[-33.33%]">
              <img src={asset("dash-gloed-2.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>

          {/* Connex */}
          <article className={`${GLAS_DONKER} left-0 top-0 flex h-[940px] w-[380px] flex-col gap-[26px]`}>
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold leading-[normal] tracking-[-0.01em]">Connex</h3>
              <span className="flex items-center gap-2 rounded-full bg-[rgba(252,104,46,0.2)] px-[14px] py-2 text-xs font-semibold leading-[normal] text-[#fc682e]">
                <img src={asset("dot.svg")} alt="" className="size-2" />
                Klantcase
              </span>
            </div>
            {FUNNEL.map((r) => (
              <div key={r.label} className="flex flex-col gap-[10px]">
                <div className="flex items-center justify-between">
                  <span className={SCHAAL}>{r.label}</span>
                  <span className="text-[18px] font-bold leading-[normal]">{r.waarde}</span>
                </div>
                <div className="h-[10px] rounded-full bg-white/10">
                  <div
                    className={`h-[10px] rounded-full ${VERLOOP}`}
                    style={{ width: `${(r.waarde / 222) * 100}%`, minWidth: 14 }}
                  />
                </div>
              </div>
            ))}
            <div className="flex flex-1 flex-col justify-end gap-[14px]">
              <blockquote className="text-[20px] font-semibold leading-[1.4]">
                “Ik heb het gevoel dat ik een in-house recruiter heb die echt voor ons werkt.”
              </blockquote>
              <p className="text-sm font-medium leading-[normal] text-[rgba(255,255,255,0.62)]">
                Suzan Boshuizen · People &amp; Culture, Connex
              </p>
            </div>
            <div className="flex flex-col gap-[6px] rounded-[20px] bg-white/[0.06] p-[22px]">
              <p className="text-sm font-medium leading-[normal] text-[rgba(255,255,255,0.62)]">
                De uitdaging bij Connex
              </p>
              <p className="flex items-baseline gap-[10px] leading-[normal]">
                <span className="text-[44px] font-bold tracking-[-0.03em]">12+</span>
                <span className={SCHAAL}>vacatures tegelijk open</span>
              </p>
            </div>
          </article>

          {/* Rij met drie kerncijfers */}
          <article className={`${GLAS_DONKER} left-[404px] top-[400px] flex h-[260px] w-[384px] flex-col justify-between`}>
            <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.62)]">Openbaar Ministerie</p>
            <div className="flex items-end justify-between">
              <span className="text-[72px] font-bold leading-[normal] tracking-[-0.03em]">2</span>
              <span className="flex">
                <img src={asset("avatar-1.png")} alt="" width={60} height={60} className="mr-[-14px] size-[60px]" />
                <img src={asset("avatar-2.png")} alt="" width={60} height={60} className="size-[60px]" />
              </span>
            </div>
            <p className={SCHAAL}>Vaste sourcers die het team en de vacatures kennen</p>
          </article>

          <article className={`${GLAS_DONKER} left-[812px] top-[400px] flex h-[260px] w-[384px] flex-col justify-between`}>
            <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.62)]">ThermoSolutions</p>
            <div className="flex items-end justify-between">
              <span className="text-[72px] font-bold leading-[normal] tracking-[-0.03em]">20+</span>
              <span aria-hidden className="flex items-end gap-2">
                {[20, 32, 26, 44].map((h, i) => (
                  <span key={i} className="w-3 rounded-md bg-white/25" style={{ height: h }} />
                ))}
                <span className={`h-[60px] w-3 rounded-md ${VERLOOP}`} />
              </span>
            </div>
            <p className={SCHAAL}>Nieuwe collega&apos;s in 6 maanden, zonder extra recruiters</p>
          </article>

          <article className={`${GLAS_DONKER} ${VERLOOP} left-[1220px] top-[400px] flex h-[260px] w-[380px] flex-col justify-between`}>
            <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)]">Openbaar Ministerie</p>
            <p className="text-[50px] font-bold leading-[normal] tracking-[-0.03em]">Ruim 3 jaar</p>
            <p className="text-[15px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)]">
              Samenwerking met het recruitmentteam van het OM
            </p>
          </article>

          {/* Onderste rij */}
          <article className={`${GLAS_DONKER} left-[404px] top-[684px] flex h-[256px] w-[792px] items-center justify-between`}>
            <div className="flex flex-col gap-[10px]">
              <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.62)]">
                Connex · kandidaten op gesprek
              </p>
              <p className="text-[80px] font-bold leading-[normal] tracking-[-0.04em]">85%</p>
              <p className="w-[330px] text-[15px] leading-[1.5] text-[rgba(255,255,255,0.62)]">
                45 van de 53 kandidaten die we voorstelden, gingen door naar een gesprek.
              </p>
            </div>
            <div className="relative h-[180px] w-[340px] shrink-0 overflow-clip">
              <img
                src={asset("gauge.svg")}
                alt=""
                className="absolute left-0 top-[10px] h-[170px] w-[340px]"
              />
              <p className="absolute left-[170px] top-[144px] -translate-x-1/2 whitespace-nowrap text-[30px] font-bold leading-[normal]">
                45/53
              </p>
            </div>
          </article>

          <article className={`${GLAS_DONKER} left-[1220px] top-[684px] flex h-[256px] w-[380px] flex-col justify-between`}>
            <p className="text-[22px] font-bold leading-[1.3] tracking-[-0.01em]">
              Benieuwd wat dit voor jullie team betekent?
            </p>
            <Knop href="#functiegroepkaart" breed>
              Ontvang de functiegroepkaart
            </Knop>
          </article>
        </Stage>
      </div>
    </section>
  );
}
