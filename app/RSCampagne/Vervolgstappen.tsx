import Formulieren from "./Formulieren";
import { CONTAINER_HEADER } from "./stijl";

export default function Vervolgstappen() {
  return (
    <section id="vervolgstappen" className="bg-linear-to-r from-[#fffaf3] to-[#ffe6d3] py-12 min-[720px]:py-[96px] min-[1240px]:py-[140px]">
      <div className={`${CONTAINER_HEADER} flex flex-col gap-10 min-[720px]:gap-16`}>
        <div className="flex flex-col gap-5">
          <p className="text-[18px] font-semibold leading-[normal] text-[#fc682e] min-[720px]:text-[22px]">
            Kies jullie vervolgstap
          </p>
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[1.05] tracking-[-0.01em] text-[#1d1d1d]">
            Twee manieren <span className="text-[#fc682e]">om te starten</span>
          </h2>
        </div>
        <Formulieren />
      </div>
    </section>
  );
}
