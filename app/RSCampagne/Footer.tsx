import { CONTAINER_HEADER as CONTAINER } from "./stijl";

const KOP = "text-sm font-semibold uppercase leading-[normal] tracking-[0.06em] text-[#fc682e]";
const LINK = "text-base leading-[normal] text-[#1d1d1d] hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-solid border-[#e4e4e4] bg-white pb-12 pt-[72px]">
      <div className={`${CONTAINER} flex flex-col gap-12`}>
        <div className="flex flex-col gap-10 min-[900px]:flex-row min-[900px]:gap-20">
          <div className="flex flex-1 flex-col gap-[10px] leading-[normal]">
            <p className="text-[30px] font-black text-[#1d1d1d]">RocketSourcers</p>
            <p className="text-base text-[rgba(29,29,29,0.72)] min-[1800px]:text-[17px]">
              Grip op instroom. Grip op groei.
            </p>
          </div>
          <nav aria-label="Campagne" className="flex flex-col gap-3">
            <p className={KOP}>Campagne</p>
            <a href="#werkwijze" className={LINK}>Aanpak</a>
            <a href="#om-case" className={LINK}>OM-case</a>
            <a href="#team" className={LINK}>Team</a>
            <a href="#vervolgstappen" className={LINK}>Vervolgstappen</a>
          </nav>
          <div className="flex flex-col gap-3">
            <p className={KOP}>Contact</p>
            <a href="mailto:info@rocketsourcers.nl" className={LINK}>info@rocketsourcers.nl</a>
            <a href="https://rocketsourcers.nl" className={LINK}>rocketsourcers.nl</a>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 border-t border-solid border-[#e4e4e4] pt-6 text-sm leading-[normal] text-[rgba(29,29,29,0.72)]">
          <li>© 2026 RocketSourcers</li>
          <li><a href="#" className="hover:underline">Privacyverklaring</a></li>
          <li><a href="#" className="hover:underline">Cookies</a></li>
        </ul>
      </div>
    </footer>
  );
}
