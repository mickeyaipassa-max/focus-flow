import { CONTAINER_HEADER as CONTAINER, asset } from "./stijl";

const NAV_ITEM = "flex items-start p-[10px] text-base leading-[18px] text-black";

function Vink() {
  return (
    <span className="relative h-[10px] w-[3px] shrink-0 min-[1800px]:w-[14px]">
      <span className="absolute inset-[-10%_-7.14%] hidden min-[1800px]:block">
        <img src={asset("vink.svg")} alt="" className="block size-full max-w-none" />
      </span>
      <img
        src={asset("vink-md.svg")}
        alt=""
        className="absolute left-1/2 top-1/2 block h-3 w-[3px] max-w-none -translate-x-1/2 -translate-y-1/2 min-[1800px]:hidden"
      />
    </span>
  );
}

function Chevron() {
  return (
    <span className="relative h-[6px] w-[12px] shrink-0">
      <span className="absolute inset-[-16.67%_-8.33%]">
        <img src={asset("chevron.svg")} alt="" className="block size-full max-w-none" />
      </span>
    </span>
  );
}

export default function Header() {
  return (
    <header className="relative">
      {/* Bovenbalk: USP's links, secundaire links rechts */}
      <div className="relative z-10 hidden h-[38px] border-b border-solid border-[#e9e9e9] bg-white min-[1240px]:block">
        <div className={`${CONTAINER} flex h-full items-center justify-between`}>
          <ul className="flex items-center gap-10">
            {[
              "Realtime arbeidsmarktdata",
              "Kandidaatbenadering op maat",
              "Inclusieve werkprocessen",
            ].map((usp) => (
              <li
                key={usp}
                className="flex items-center gap-2 text-base leading-[35px] text-black"
              >
                <Vink />
                {usp}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ul className="flex items-center gap-6">
              <li>
                <a href="#" className={NAV_ITEM}>
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className={NAV_ITEM}>
                  Vacatures
                </a>
              </li>
              <li>
                <a href="#resultaten" className={`${NAV_ITEM} pr-0`}>
                  Resultaten
                </a>
              </li>
            </ul>
            <Chevron />
          </div>
        </div>
      </div>

      {/* Hoofdbalk: logo, navigatie en CTA */}
      <div className="relative bg-white shadow-[2px_2px_7px_rgba(0,0,0,0.1)]">
        <div
          className={`${CONTAINER} flex h-[96px] items-center justify-between gap-6`}
        >
          <a href="#" className="block h-[57px] w-[390px] max-w-[55vw] shrink">
            <img
              src={asset("logo.svg")}
              alt="RocketSourcers"
              width={390}
              height={57}
              className="size-full object-contain object-left"
            />
          </a>
          <nav className="flex items-center gap-4" aria-label="Hoofdnavigatie">
            <a href="#segmenten" className={`${NAV_ITEM} hidden min-[1000px]:flex`}>
              Ons platform
            </a>
            <a href="#werkwijze" className={`${NAV_ITEM} hidden min-[1000px]:flex`}>
              Zo werkt het
            </a>
            <a
              href="#"
              className={`${NAV_ITEM} hidden items-center gap-[10px] min-[1000px]:flex`}
            >
              Over ons
              <Chevron />
            </a>
            <a href="#vervolgstappen" className={`${NAV_ITEM} hidden min-[1000px]:flex`}>
              Contact
            </a>
            <a
              href="#sourcinggesprek"
              className="flex items-start whitespace-nowrap rounded-[90px] border border-solid border-[#fc682e] px-6 py-4 text-base leading-[18px] text-black transition-colors hover:bg-[#fff2e9]"
            >
              Plan een sourcing call
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
