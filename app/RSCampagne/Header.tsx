import MobielMenu from "./MobielMenu";
import { CONTAINER_HEADER as CONTAINER, asset } from "./stijl";

const NAV_ITEM =
  "flex items-start whitespace-nowrap p-[10px] text-sm leading-[18px] text-black max-[1239px]:px-2 min-[1240px]:text-base";

function Vink() {
  return (
    <span className="relative h-[10px] w-[14px] shrink-0 min-[1240px]:w-[3px] min-[1800px]:w-[14px]">
      {/* Vinkje van 14px: onder 1240px (Figma "905 - 1239" e.d.) en vanaf 1800px */}
      <span className="absolute inset-[-10%_-7.14%] block min-[1240px]:hidden min-[1800px]:block">
        <img src={asset("vink.svg")} alt="" className="block size-full max-w-none" />
      </span>
      <img
        src={asset("vink-md.svg")}
        alt=""
        className="absolute left-1/2 top-1/2 hidden h-3 w-[3px] max-w-none -translate-x-1/2 -translate-y-1/2 min-[1240px]:block min-[1800px]:hidden"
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
      {/* Onder 1240px: 3 USP's vanaf 905px, 2 vanaf 720px, 1 daaronder (Figma "905 - 1239", "720 - 904", "719 -") */}
      <div className="relative z-10 h-[27px] border-b border-solid border-[#e9e9e9] bg-white min-[720px]:h-[38px]">
        <div
          className={`${CONTAINER} flex h-full items-center justify-center min-[905px]:justify-between`}
        >
          <ul className="flex items-center gap-6 min-[1240px]:gap-10">
            {[
              { tekst: "Realtime arbeidsmarktdata", zicht: "flex" },
              { tekst: "Kandidaatbenadering op maat", zicht: "hidden min-[720px]:flex" },
              { tekst: "Inclusieve werkprocessen", zicht: "hidden min-[905px]:flex" },
            ].map((usp) => (
              <li
                key={usp.tekst}
                className={`${usp.zicht} items-center gap-2 whitespace-nowrap text-sm leading-[27px] text-black min-[720px]:leading-[35px] min-[1240px]:text-base`}
              >
                <Vink />
                {usp.tekst}
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2 min-[905px]:flex">
            <ul className="flex items-center gap-6">
              <li>
                <a href="#" className={NAV_ITEM}>
                  Blog
                </a>
              </li>
              <li className="hidden min-[1240px]:block">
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
          className={`${CONTAINER} flex h-[70px] items-center justify-between gap-6 min-[720px]:h-[73px] min-[1240px]:h-[96px]`}
        >
          <a
            href="#"
            className="block h-8 w-[220px] shrink min-[720px]:h-[34px] min-[720px]:w-[234px] min-[1240px]:h-[57px] min-[1240px]:w-[390px]"
          >
            <img
              src={asset("logo.svg")}
              alt="RocketSourcers"
              width={390}
              height={57}
              className="size-full object-contain object-left"
            />
          </a>
          <nav className="flex items-center gap-2 min-[1240px]:gap-4" aria-label="Hoofdnavigatie">
            <a href="#segmenten" className={`${NAV_ITEM} hidden min-[905px]:flex`}>
              Ons platform
            </a>
            <a href="#werkwijze" className={`${NAV_ITEM} hidden min-[905px]:flex`}>
              Zo werkt het
            </a>
            <a
              href="#"
              className={`${NAV_ITEM} hidden items-center gap-[10px] min-[905px]:flex`}
            >
              Over ons
              <Chevron />
            </a>
            <a href="#vervolgstappen" className={`${NAV_ITEM} hidden min-[905px]:flex`}>
              Contact
            </a>
            <a
              href="#sourcinggesprek"
              className="hidden items-start whitespace-nowrap rounded-[90px] border border-solid border-[#fc682e] px-4 py-2 text-sm leading-[18px] text-black transition-colors hover:bg-[#fff2e9] min-[720px]:flex min-[1240px]:px-6 min-[1240px]:py-4 min-[1240px]:text-base"
            >
              Plan een sourcing call
            </a>
          </nav>
          <MobielMenu />
        </div>
      </div>
    </header>
  );
}
