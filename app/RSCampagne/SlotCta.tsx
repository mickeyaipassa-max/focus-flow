import Knop from "./Knop";
import Stage from "./Stage";
import { CONTAINER, asset, donkerVerloop } from "./stijl";

export default function SlotCta() {
  return (
    <section
      className="relative overflow-hidden py-[clamp(64px,6.19vw,130px)] text-white"
      style={{ backgroundImage: donkerVerloop(157.26) }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1100px]:block">
        <div className="absolute left-1/2 top-0 h-full w-[2100px] -translate-x-1/2">
          <div className="absolute left-[-450px] top-[520px] size-[800px]">
            <div className="absolute inset-[-27.5%]">
              <img src={asset("slot-glow.svg")} alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${CONTAINER} relative flex flex-col items-center gap-12 min-[1100px]:flex-row min-[1100px]:gap-[100px]`}
      >
        <div className="flex flex-1 flex-col items-start gap-8">
          <h2 className="font-black uppercase leading-none tracking-[-0.01em] text-[clamp(40px,3.81vw,80px)]">
            Welke functie komt bij jullie{" "}
            <span className="text-[#fc682e]">steeds terug?</span>
          </h2>
          <p className="text-[clamp(18px,1.05vw,22px)] leading-[1.55] text-[rgba(255,255,255,0.72)]">
            Neem één functiegroep mee. We bespreken waar jullie team tijd kwijt
            is, welk sourcingwerk we kunnen overnemen en waar de overdracht het
            beste past.
          </p>
          <Knop href="#sourcinggesprek">Bespreek jullie wervingsvraag</Knop>
        </div>

        <Stage width={620} height={620} className="max-w-[620px] min-[1100px]:w-[620px] min-[1100px]:shrink-0">
          {/* Fotocollage: dezelfde teamfoto's als in de hero, andere uitsnede */}
          <div className="absolute left-0 top-[60px] h-[380px] w-[290px] overflow-hidden rounded-[28px] bg-linear-to-r from-[#ee7203] to-[#d93b09]">
            <img
              src={asset("team-3.png")}
              alt=""
              className="absolute max-w-none"
              style={{ height: "117.65%", left: "-27.08%", top: "-2.35%", width: "154.16%" }}
            />
          </div>
          <div className="absolute left-[320px] top-0 size-[300px] overflow-hidden rounded-[28px] bg-[#fff2e9]">
            <img
              src={asset("team-2.png")}
              alt=""
              className="absolute max-w-none"
              style={{ height: "142.86%", left: "-21.43%", top: "-2.86%", width: "142.86%" }}
            />
          </div>
          <div className="absolute left-[320px] top-[330px] h-[290px] w-[300px] overflow-hidden rounded-[28px] bg-[#ececec]">
            <img
              src={asset("team-7.png")}
              alt=""
              className="absolute max-w-none"
              style={{ height: "142.86%", left: "-5.24%", top: "-2.86%", width: "110.48%" }}
            />
          </div>
        </Stage>
      </div>
    </section>
  );
}
