import { CONTAINER, VERLOOP, asset } from "./stijl";

const PILLS = [
  { label: "Rijksdiensten", href: "#segmenten" },
  { label: "Gemeenten & provincies", href: "#segmenten" },
  { label: "Waterschappen", href: "#segmenten" },
  { label: "Bekijk de OM-case", href: "#om-case" },
  { label: "Plan een gesprek", href: "#sourcinggesprek" },
];

/** Oranje band met snelkoppelingen onder de hero. */
export default function Snelkoppelingen() {
  return (
    <section className={`${VERLOOP} py-10`}>
      <ul
        className={`${CONTAINER} grid grid-cols-1 gap-4 min-[700px]:grid-cols-2 min-[1200px]:grid-cols-5 min-[1200px]:gap-6`}
      >
        {PILLS.map((p) => (
          <li key={p.label}>
            <a
              href={p.href}
              className="flex items-center justify-center gap-[10px] whitespace-nowrap rounded-full border-[1.5px] border-solid border-[#ee7203] bg-white py-4 text-[17px] font-semibold leading-[normal] text-[#0f0f0f] shadow-[2px_2px_14px_rgba(0,0,0,0.1)] transition-transform hover:-translate-y-0.5"
            >
              {p.label}
              <img
                src={asset("arrow-band.svg")}
                alt=""
                width={18}
                height={18}
                className="size-[18px] shrink-0 rotate-90"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
