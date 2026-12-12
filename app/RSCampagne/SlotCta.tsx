import Knop from "./Knop";
import { CONTAINER_WIDE, asset, donkerVerloop } from "./stijl";

/** Verloophoek per Figma-frame (2100 / 1440 / 1240). */
const VERLOPEN = [
  { hoek: 160.008, zicht: "hidden min-[1800px]:block" },
  { hoek: 155.781, zicht: "hidden min-[1440px]:max-[1799px]:block" },
  { hoek: 155.122, zicht: "hidden min-[1240px]:max-[1439px]:block" },
] as const;

/** Gloed linksonder: 2100-canvas en de (gedeelde) 1440/1240-maat. */
const GLOEDEN = [
  { canvas: 2100, zicht: "hidden min-[1800px]:block", x: -450, maat: 800 },
  { canvas: 1440, zicht: "hidden min-[1240px]:max-[1799px]:block", x: -308.57, maat: 548.571 },
] as const;

/** Fotocollage ontworpen op 620px; de kleinere frames zijn een uniforme schaal daarvan. */
const FOTOS = [
  {
    src: "team-3.png",
    box: "left-0 top-[60px] h-[380px] w-[290px] bg-linear-to-r from-[#ee7203] to-[#d93b09]",
    img: { height: "117.65%", left: "-27.08%", top: "-2.35%", width: "154.16%" },
  },
  {
    src: "team-2.png",
    box: "left-[320px] top-0 size-[300px] bg-[#fff2e9]",
    img: { height: "142.86%", left: "-21.43%", top: "-2.86%", width: "142.86%" },
  },
  {
    src: "team-7.png",
    box: "left-[320px] top-[330px] h-[290px] w-[300px] bg-[#ececec]",
    img: { height: "142.86%", left: "-5.24%", top: "-2.86%", width: "110.48%" },
  },
] as const;

export default function SlotCta() {
  return (
    <section className="relative overflow-hidden bg-black py-12 text-white min-[720px]:py-[72px]">
      {VERLOPEN.map((v) => (
        <div
          key={v.hoek}
          aria-hidden
          className={`pointer-events-none absolute inset-0 ${v.zicht}`}
          style={{ backgroundImage: donkerVerloop(v.hoek) }}
        />
      ))}
      {GLOEDEN.map((g) => (
        <div
          key={g.canvas}
          aria-hidden
          className={`pointer-events-none absolute inset-0 overflow-hidden ${g.zicht}`}
        >
          <div className="absolute left-1/2 top-0 h-full -translate-x-1/2" style={{ width: g.canvas }}>
            <div className="absolute top-[520px]" style={{ left: g.x, width: g.maat, height: g.maat }}>
              <div className="absolute inset-[-27.5%]">
                <img src={asset("slot-glow.svg")} alt="" className="block size-full max-w-none" />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div
        className={`${CONTAINER_WIDE} relative flex flex-col items-start gap-12 min-[1240px]:flex-row min-[1240px]:items-center min-[1240px]:gap-8`}
      >
        <div className="flex min-w-0 flex-1 flex-col items-center gap-8 text-center min-[720px]:items-start min-[720px]:text-left">
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-none tracking-[-0.56px]">
            Welke functie <br className="hidden min-[1240px]:block" />
            komt bij jullie <span className="text-[#fc682e]">steeds terug?</span>
          </h2>
          <p className="text-sm leading-[1.6] min-[720px]:text-base min-[720px]:leading-[1.55]">
            Denk aan één functie waarvoor jullie vaak mensen zoeken. In een
            vrijblijvend gesprek kijken we samen wat veel tijd kost, welk
            zoekwerk wij kunnen overnemen en wanneer jullie het contact met
            kandidaten overnemen.
          </p>
          <Knop href="#sourcinggesprek" breedMobiel>Vraag een vrijblijvend gesprek aan</Knop>
        </div>

        <div
          aria-hidden
          className="relative size-[310px] shrink-0 max-[1239px]:self-center min-[720px]:size-[431px] min-[1440px]:size-[503.75px] min-[1800px]:size-[620px]"
        >
          <div className="absolute left-0 top-0 size-[620px] origin-top-left scale-[0.5] min-[720px]:scale-[0.6952] min-[1440px]:scale-[0.8125] min-[1800px]:scale-100">
            {FOTOS.map((f) => (
              <div
                key={f.src}
                className={`absolute overflow-hidden rounded-[28px] ${f.box}`}
              >
                <img
                  src={asset(f.src)}
                  alt=""
                  className="absolute max-w-none"
                  style={f.img}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
