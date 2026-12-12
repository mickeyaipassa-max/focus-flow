import Formulieren from "./Formulieren";
import { CONTAINER_HEADER } from "./stijl";

export default function Vervolgstappen() {
  return (
    <section id="vervolgstappen" className="bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] py-12 min-[720px]:py-[96px] min-[1240px]:py-[140px]">
      <div className={`${CONTAINER_HEADER} flex flex-col gap-10 min-[720px]:gap-16`}>
        <div className="flex flex-col items-center gap-4 text-center min-[720px]:items-stretch min-[720px]:gap-5 min-[720px]:text-left">
          <p className="text-[18px] font-semibold leading-[normal] text-[#fc682e] min-[720px]:text-[22px] min-[1800px]:text-black">
            Vrijblijvend verder
          </p>
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#1d1d1d] min-[720px]:leading-[1.05] min-[720px]:tracking-[-0.01em]">
            Kijk eerst <span className="text-[#fc682e]">of het bij jullie past</span>
          </h2>
          <p className="max-w-[800px] text-sm leading-[1.4] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">
            Lees eerst zelf mee met de functiegroepkaart, of bespreek jullie vraag
            vrijblijvend met een sourcer. Jullie bepalen zelf wat past.
          </p>
        </div>
        <Formulieren />
      </div>
    </section>
  );
}
