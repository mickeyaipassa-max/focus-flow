import Formulieren from "./Formulieren";
import { CONTAINER, EYEBROW, H2 } from "./stijl";

export default function Vervolgstappen() {
  return (
    <section id="vervolgstappen" className="bg-white py-[clamp(64px,6.67vw,140px)]">
      <div className={`${CONTAINER} flex flex-col gap-[clamp(40px,3.05vw,64px)]`}>
        <div className="flex flex-col gap-6 min-[1100px]:flex-row min-[1100px]:items-end min-[1100px]:gap-20">
          <div className="flex flex-1 flex-col gap-5">
            <p className={`${EYEBROW} text-[#fc682e]`}>Kies jullie vervolgstap</p>
            <h2 className={H2}>
              Twee manieren <span className="text-[#fc682e]">om te starten</span>
            </h2>
          </div>
          <p className="text-[clamp(17px,0.95vw,20px)] leading-[1.55] text-[rgba(29,29,29,0.72)] min-[1100px]:w-[560px] min-[1100px]:shrink-0">
            Verken eerst zelf één functiegroep, of bespreek jullie terugkerende
            wervingsvraag direct met ons.
          </p>
        </div>
        <Formulieren />
      </div>
    </section>
  );
}
