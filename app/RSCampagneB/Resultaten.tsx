import type { CSSProperties } from "react";
import Onthul from "./Onthul";
import Stage from "./Stage";
import styles from "./Resultaten.module.css";
import { CONTAINER_WIDE, VERLOOP, asset } from "./stijl";

const GLAS_DONKER =
  "absolute overflow-clip rounded-[28px] border border-solid border-white/[0.14] bg-white/[0.07] p-[30px] backdrop-blur-[15px]";
const DIM = "font-medium leading-[normal] text-[rgba(255,255,255,0.62)]";

const FUNNEL = [
  { label: "Kandidaten met interesse", waarde: 222 },
  { label: "Voorgesteld aan het team", waarde: 53 },
  { label: "Op gesprek gekomen", waarde: 45 },
  { label: "Nieuwe collega's aangenomen", waarde: 8 },
];

/** Maten per Figma-frame: lg = 2100 (dashboard 1600×728), md = 1440 (1200×642; 1240 is dezelfde opzet, geschaald). */
const MAAT = {
  lg: {
    breedte: 1600,
    hoogte: 728,
    gloed1: { l: 478, t: 118 },
    gloed2: { l: 1150, t: 348 },
    connex: { t: 30, h: 698, w: 380, gap: 26, balken: [318, 75.919, 64.459, 14] },
    vaste: { l: 404, t: 188, w: 384, h: 260 },
    thermo: { l: 812, t: 188, w: 384, h: 260 },
    samen: { l: 1220, t: 188, w: 380, h: 260 },
    door: { l: 404, t: 472, w: 792, h: 256 },
    cta: { l: 1220, t: 472, w: 380, h: 256 },
    gauge: { w: 340, h: 170, l: 0, labelL: 170, wrapW: 340 },
  },
  md: {
    breedte: 1200,
    hoogte: 642,
    gloed1: { l: 388.38, t: 118 },
    gloed2: { l: 934.38, t: 348 },
    connex: { t: 15, h: 627, w: 308.75, gap: 16, balken: [246.75, 75.919, 64.459, 14] },
    vaste: { l: 322.75, t: 112, w: 281, h: 260 },
    thermo: { l: 617.75, t: 112, w: 276, h: 260 },
    samen: { l: 907.75, t: 112, w: 292, h: 260 },
    door: { l: 322.75, t: 386, w: 571, h: 256 },
    cta: { l: 907.75, t: 386, w: 292, h: 256 },
    gauge: { w: 258, h: 129, l: 12.75, labelL: 139.5, wrapW: 265 },
  },
} as const;

function pos(k: { l: number; t: number; w: number; h: number }) {
  return { left: k.l, top: k.t, width: k.w, height: k.h };
}

/** Cijfer dat oploopt van 0 tot `waarde`; `na` is het achtervoegsel, `v` de vertraging in seconden. */
function Tel({ waarde, na = "", v = 0, className }: { waarde: number; na?: string; v?: number; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">
        {waarde}
        {na}
      </span>
      <span
        aria-hidden
        data-tel
        className={styles.tel}
        style={{ "--tot": waarde, "--na": JSON.stringify(na), "--v": `${v}s` } as CSSProperties}
      />
    </span>
  );
}

function Dashboard({ v }: { v: "lg" | "md" }) {
  const m = MAAT[v];
  const lg = v === "lg";
  return (
    <Stage width={m.breedte} height={m.hoogte}>
      {/* Gloeden */}
      <div className="pointer-events-none absolute size-[620px]" style={{ left: m.gloed1.l, top: m.gloed1.t }}>
        <div className="absolute inset-[-25.81%]">
          <img src={asset("dash-gloed-1.svg")} alt="" className="block size-full max-w-none" />
        </div>
      </div>
      <div className="pointer-events-none absolute size-[480px]" style={{ left: m.gloed2.l, top: m.gloed2.t }}>
        <div className="absolute inset-[-33.33%]">
          <img src={asset("dash-gloed-2.svg")} alt="" className="block size-full max-w-none" />
        </div>
      </div>

      {/* Connex */}
      <article
        className={`${GLAS_DONKER} left-0 flex flex-col`}
        style={{ top: m.connex.t, height: m.connex.h, width: m.connex.w, gap: m.connex.gap }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[24px] font-semibold leading-[normal] tracking-[-0.24px]">Connex</h3>
          <span className="flex items-center gap-2 rounded-full bg-[rgba(252,104,46,0.2)] px-[14px] py-2 text-xs font-semibold leading-[normal] text-[#fc682e]">
            {lg ? (
              <img src={asset("dot.svg")} alt="" className="size-2" />
            ) : (
              <img src={asset("feather-briefcase.svg")} alt="" className="size-[14px]" />
            )}
            Klantcase
          </span>
        </div>
        {FUNNEL.map((r, i) => (
          <div key={r.label} className="flex flex-col gap-[10px]">
            <div className="flex items-center justify-between whitespace-nowrap">
              <span className={`${DIM} ${lg ? "text-[15px]" : "text-[16px]"}`}>{r.label}</span>
              <Tel waarde={r.waarde} v={0.15 * i} className={`font-bold leading-[normal] ${lg ? "text-[18px]" : "text-base"}`} />
            </div>
            <div className="h-[10px] overflow-clip rounded-full bg-white/10">
              <div
                data-bar
                className={`h-[10px] rounded-full ${VERLOOP} ${styles.balk}`}
                style={{ "--w": `${m.connex.balken[i]}px`, "--v": `${0.15 * i}s` } as CSSProperties}
              />
            </div>
          </div>
        ))}
        <div className={`flex flex-col justify-end gap-[14px] ${lg ? "h-[149px]" : ""}`}>
          {lg ? (
            <blockquote className="text-[20px] font-semibold leading-[1.4]">
              “Ik heb het gevoel dat ik een in-house recruiter heb die echt voor ons werkt.”
            </blockquote>
          ) : (
            <blockquote className="text-[16px] font-light italic leading-[1.4]">
              “Ik heb het gevoel dat ik een in-house recruiter heb die echt voor ons werkt.”
            </blockquote>
          )}
          <p className={`${DIM} ${lg ? "text-sm" : "text-[16px]"}`}>
            Suzan Boshuizen · People &amp; Culture, Connex
          </p>
        </div>
        <div className="flex flex-col gap-[6px] rounded-[20px] bg-white/[0.06] p-[22px] leading-[normal]">
          <p className="whitespace-nowrap text-sm font-medium">De uitdaging bij Connex</p>
          <p className="flex items-baseline gap-[10px]">
            <Tel waarde={12} na="+" v={0.7} className="text-[44px] font-bold tracking-[-1.32px] text-[#fc682e]" />
            <span className={`font-medium ${lg ? "text-[15px]" : "text-[16px]"}`}>
              vacatures tegelijk open
            </span>
          </p>
        </div>
      </article>

      {/* Vaste sourcers */}
      <article className={`${GLAS_DONKER} flex flex-col justify-between`} style={pos(m.vaste)}>
        <p className={`text-[17px] ${DIM}`}>Openbaar Ministerie</p>
        <div className="flex items-end justify-between">
          <Tel waarde={2} v={0.3} className="text-[72px] font-bold leading-[normal] tracking-[-2.16px]" />
          <span className="flex">
            <img
              src={asset("avatar-1.png")}
              alt=""
              width={60}
              height={60}
              className={`mr-[-14px] size-[60px] ${styles.pop}`}
              style={{ "--v": "0.5s" } as CSSProperties}
            />
            <img
              src={asset("avatar-2.png")}
              alt=""
              width={60}
              height={60}
              className={`size-[60px] ${styles.pop}`}
              style={{ "--v": "0.65s" } as CSSProperties}
            />
          </span>
        </div>
        <p className={`whitespace-nowrap font-medium leading-[normal] ${lg ? "text-[15px]" : "text-[16px]"}`}>
          Vaste sourcers die het team
          <br />
          en de vacatures kennen
        </p>
      </article>

      {/* ThermoSolutions */}
      <article className={`${GLAS_DONKER} flex flex-col justify-between`} style={pos(m.thermo)}>
        <p className={`text-[17px] ${DIM}`}>ThermoSolutions</p>
        <div className="flex items-end justify-between">
          <Tel
            waarde={20}
            na="+"
            v={0.4}
            className={`font-bold leading-[normal] ${lg ? "text-[72px] tracking-[-2.16px]" : "text-[60px] tracking-[-1.8px]"}`}
          />
          <span aria-hidden className="flex items-end gap-2">
            {[20, 32, 26, 44].map((h, i) => (
              <span
                key={i}
                data-staaf
                className={`w-3 rounded-md bg-white/25 ${styles.staaf}`}
                style={{ "--h": `${h}px`, "--v": `${0.4 + 0.12 * i}s` } as CSSProperties}
              />
            ))}
            <span
              data-staaf
              className={`w-3 rounded-md ${VERLOOP} ${styles.staaf}`}
              style={{ "--h": "60px", "--v": "0.88s" } as CSSProperties}
            />
          </span>
        </div>
        <p className={`whitespace-nowrap font-medium leading-[normal] ${lg ? "text-[15px]" : "text-[14px]"}`}>
          Nieuwe collega&apos;s in 6 maanden,
          <br />
          zonder extra recruiters
        </p>
      </article>

      {/* Samenwerking (oranje) */}
      <article
        className={`${GLAS_DONKER} ${VERLOOP} flex flex-col justify-between`}
        style={pos(m.samen)}
      >
        <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)]">
          Openbaar Ministerie
        </p>
        <p
          className={`font-bold leading-[normal] ${lg ? "whitespace-nowrap text-[50px] tracking-[-1.5px]" : "w-[230px] text-[40px] tracking-[-1.2px]"}`}
        >
          Ruim <Tel waarde={3} v={0.6} /> jaar
        </p>
        <p
          className={`font-medium leading-[normal] text-[rgba(255,255,255,0.85)] ${lg ? "text-[15px]" : "w-[230px] text-[16px]"}`}
        >
          Samenwerking met het recruitmentteam
        </p>
      </article>

      {/* Doorstroom */}
      <article className={`${GLAS_DONKER} flex items-center justify-between`} style={pos(m.door)}>
        <div className="flex flex-col gap-[10px]">
          <p className={`whitespace-nowrap font-medium leading-[normal] text-[#ee7203] ${lg ? "text-[17px]" : "text-[15px]"}`}>
            Connex · kandidaten op gesprek
          </p>
          <Tel
            waarde={85}
            na="%"
            v={0.5}
            className={`font-bold leading-[normal] ${lg ? "text-[80px] tracking-[-3.2px]" : "text-[68px] tracking-[-2.72px]"}`}
          />
          <p className={`leading-[1.5] ${lg ? "w-[330px] text-[15px]" : "w-[244px] text-[16px]"}`}>
            45 van de 53 kandidaten die we voorstelden, gingen door naar een gesprek.
          </p>
        </div>
        <div className="relative h-[180px] shrink-0 overflow-clip" style={{ width: m.gauge.wrapW }}>
          <img
            src={asset("gauge-spoor.svg")}
            alt=""
            className="absolute top-[10px] max-w-none"
            style={{ left: m.gauge.l, width: m.gauge.w, height: m.gauge.h }}
          />
          <img
            data-gauge
            src={asset("gauge-vul.svg")}
            alt=""
            className={`absolute top-[10px] max-w-none ${styles.vul}`}
            style={{ left: m.gauge.l, width: m.gauge.w, height: m.gauge.h, "--v": "0.5s" } as CSSProperties}
          />
          <p
            className="absolute top-[144px] -translate-x-1/2 whitespace-nowrap text-[30px] font-bold leading-[normal]"
            style={{ left: m.gauge.labelL }}
          >
            <Tel waarde={45} na="/53" v={0.5} />
          </p>
        </div>
      </article>

      {/* Start-CTA */}
      <article className={`${GLAS_DONKER} flex flex-col justify-between`} style={pos(m.cta)}>
        <p
          className={`font-bold leading-[1.3] ${lg ? "text-[22px] tracking-[-0.22px]" : "w-[230px] text-[21px] tracking-[-0.21px]"}`}
        >
          Bereik meer passende kandidaten
        </p>
        <a
          href="#sourcinggesprek"
          className={`flex w-full items-center gap-3 rounded-full font-semibold leading-[normal] transition-opacity hover:opacity-90 ${VERLOOP} ${lg ? "px-8 py-5 text-[18px]" : "p-5 text-base"}`}
        >
          <span className={lg ? "" : "flex-1"}>Plan een gesprek</span>
          <img src={asset("arrow-wit.svg")} alt="" width={20} height={20} className="size-5 shrink-0" />
        </a>
      </article>
    </Stage>
  );
}


const GLAS_FLOW =
  "overflow-clip rounded-[28px] border border-solid border-white/[0.14] bg-white/[0.07] p-6 backdrop-blur-[15px] min-[720px]:p-[30px]";

/**
 * Dashboard onder 1240px (Figma "905 - 1239", "720 - 904", "719 -"): zelfde
 * kaarten als het podium, maar in de normale stroom. De balken zijn percentages
 * van de balkbreedte (318px in het ontwerp), twee kolommen vanaf 720px en één
 * kolom daaronder.
 */
function DashboardStroom() {
  const balkBreedte = MAAT.lg.connex.balken[0];
  return (
    <div className="flex flex-col gap-4 min-[720px]:gap-6">
      <article className={`${GLAS_FLOW} flex flex-col gap-5 min-[720px]:gap-6`}>
        <div className="flex items-center justify-between">
          <h3 className="text-[24px] font-semibold leading-[normal] tracking-[-0.24px]">Connex</h3>
          <span className="flex items-center gap-2 rounded-full bg-[rgba(252,104,46,0.2)] px-[14px] py-2 text-xs font-semibold leading-[normal] text-[#fc682e]">
            <img src={asset("feather-briefcase.svg")} alt="" className="size-[14px]" />
            Klantcase
          </span>
        </div>
        <div className="flex flex-col gap-5 min-[720px]:grid min-[720px]:grid-cols-2 min-[720px]:gap-x-10 min-[720px]:gap-y-6">
          {FUNNEL.map((r, i) => (
            <div key={r.label} className="flex flex-col gap-[10px]">
              <div className="flex items-center justify-between gap-3">
                <span className={`${DIM} text-[15px]`}>{r.label}</span>
                <Tel waarde={r.waarde} v={0.15 * i} className="text-[18px] font-bold leading-[normal] min-[720px]:text-base" />
              </div>
              <div className="h-[10px] overflow-clip rounded-full bg-white/10">
                <div
                  data-bar
                  className={`h-[10px] rounded-full ${VERLOOP} ${styles.balk}`}
                  style={{ "--w": `${(MAAT.lg.connex.balken[i] / balkBreedte) * 100}%`, "--v": `${0.15 * i}s` } as CSSProperties}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-5 min-[720px]:flex-row min-[720px]:items-stretch min-[720px]:gap-6">
          <div className="flex flex-1 flex-col justify-end gap-[14px]">
            <blockquote className="text-[16px] font-light italic leading-[1.4] min-[720px]:leading-[25.2px]">
              “Ik heb het gevoel dat ik een in-house recruiter heb die echt voor ons werkt.”
            </blockquote>
            <p className={`${DIM} text-sm`}>Suzan Boshuizen · People &amp; Culture, Connex</p>
          </div>
          <div className="flex flex-col gap-[6px] rounded-[20px] bg-white/[0.06] p-[22px] leading-[normal] min-[720px]:w-[300px] min-[720px]:shrink-0">
            <p className="text-sm font-medium">De uitdaging bij Connex</p>
            <p className="flex items-baseline gap-[10px]">
              <Tel waarde={12} na="+" v={0.7} className="text-[44px] font-bold tracking-[-1.32px] text-[#fc682e]" />
              <span className="text-[15px] font-medium">vacatures tegelijk open</span>
            </p>
          </div>
        </div>
      </article>

      <div className="grid grid-cols-1 gap-4 min-[720px]:grid-cols-2 min-[720px]:gap-6">
        <article className={`${GLAS_FLOW} flex min-h-[220px] flex-col justify-between gap-6`}>
          <p className={`text-[17px] ${DIM}`}>Openbaar Ministerie</p>
          <div className="flex items-end justify-between">
            <Tel waarde={2} v={0.3} className="text-[72px] font-bold leading-[normal] tracking-[-2.16px]" />
            <span className="flex">
              <img src={asset("avatar-1.png")} alt="" width={60} height={60} className={`mr-[-14px] size-[60px] ${styles.pop}`} style={{ "--v": "0.5s" } as CSSProperties} />
              <img src={asset("avatar-2.png")} alt="" width={60} height={60} className={`size-[60px] ${styles.pop}`} style={{ "--v": "0.65s" } as CSSProperties} />
            </span>
          </div>
          <p className="text-[15px] font-medium leading-[normal]">Vaste sourcers die het team en de vacatures kennen</p>
        </article>

        <article className={`${GLAS_FLOW} flex min-h-[220px] flex-col justify-between gap-6`}>
          <p className={`text-[17px] ${DIM}`}>ThermoSolutions</p>
          <div className="flex items-end justify-between">
            <Tel waarde={20} na="+" v={0.4} className="text-[60px] font-bold leading-[normal] tracking-[-1.8px]" />
            <span aria-hidden className="flex items-end gap-2">
              {[20, 32, 26, 44].map((h, i) => (
                <span key={i} data-staaf className={`w-3 rounded-md bg-white/25 ${styles.staaf}`} style={{ "--h": `${h}px`, "--v": `${0.4 + 0.12 * i}s` } as CSSProperties} />
              ))}
              <span data-staaf className={`w-3 rounded-md ${VERLOOP} ${styles.staaf}`} style={{ "--h": "60px", "--v": "0.88s" } as CSSProperties} />
            </span>
          </div>
          <p className="text-[15px] font-medium leading-[normal]">Nieuwe collega&apos;s in 6 maanden, zonder extra recruiters</p>
        </article>

        <article className={`${GLAS_FLOW} ${VERLOOP} flex min-h-[220px] flex-col justify-between gap-6`}>
          <p className="text-[17px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)]">Openbaar Ministerie</p>
          <p className="whitespace-nowrap text-[44px] font-bold leading-[normal] tracking-[-1.32px] min-[720px]:text-[50px] min-[720px]:tracking-[-1.5px]">
            Ruim <Tel waarde={3} v={0.6} /> jaar
          </p>
          <p className="text-[15px] font-medium leading-[normal] text-[rgba(255,255,255,0.85)]">
            Samenwerking met het recruitmentteam
          </p>
        </article>

        <article className={`${GLAS_FLOW} flex min-h-[220px] flex-col justify-between gap-6`}>
          <p className="text-[22px] font-bold leading-[1.3] tracking-[-0.22px]">Bereik meer passende kandidaten</p>
          <a
            href="#sourcinggesprek"
            className={`flex w-full items-center justify-between gap-3 rounded-full px-6 py-[18px] text-base font-semibold leading-[normal] transition-opacity hover:opacity-90 min-[720px]:px-8 min-[720px]:py-5 ${VERLOOP}`}
          >
            <span>Plan een gesprek</span>
            <img src={asset("arrow-wit.svg")} alt="" width={20} height={20} className="size-5 shrink-0" />
          </a>
        </article>

        <article className={`${GLAS_FLOW} flex flex-col items-center justify-between gap-6 min-[720px]:col-span-2 min-[720px]:flex-row`}>
          <div className="flex flex-col gap-[10px]">
            <p className="text-[15px] font-medium leading-[normal] text-[#ee7203] min-[720px]:text-[17px]">Connex · kandidaten op gesprek</p>
            <Tel waarde={85} na="%" v={0.5} className="text-[68px] font-bold leading-[normal] tracking-[-2.72px] min-[720px]:text-[80px] min-[720px]:tracking-[-3.2px]" />
            <p className="max-w-[330px] text-[15px] leading-[1.5]">45 van de 53 kandidaten die we voorstelden, gingen door naar een gesprek.</p>
          </div>
          <div className="relative h-[180px] w-[265px] shrink-0 overflow-clip">
            <img src={asset("gauge-spoor.svg")} alt="" className="absolute top-[10px] max-w-none" style={{ left: MAAT.md.gauge.l, width: MAAT.md.gauge.w, height: MAAT.md.gauge.h }} />
            <img
              data-gauge
              src={asset("gauge-vul.svg")}
              alt=""
              className={`absolute top-[10px] max-w-none ${styles.vul}`}
              style={{ left: MAAT.md.gauge.l, width: MAAT.md.gauge.w, height: MAAT.md.gauge.h, "--v": "0.5s" } as CSSProperties}
            />
            <p className="absolute top-[144px] -translate-x-1/2 whitespace-nowrap text-[30px] font-bold leading-[normal]" style={{ left: MAAT.md.gauge.labelL }}>
              <Tel waarde={45} na="/53" v={0.5} />
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function Resultaten() {
  return (
    <Onthul
      id="resultaten"
      className="relative overflow-hidden bg-linear-to-b from-black via-[#160904] via-55% to-[#3a1607] py-12 text-white min-[720px]:py-[72px]"
    >
      {/* Zonder JavaScript direct de eindstand tonen */}
      <noscript>
        <style>{`[data-tel]{--n:var(--tot)!important}[data-bar]{width:var(--w)!important}[data-staaf]{height:var(--h)!important}[data-gauge]{--hoek:154deg!important}`}</style>
      </noscript>
      <div className={`${CONTAINER_WIDE} flex flex-col gap-6`}>
        <div className="flex flex-col items-center gap-4 text-center min-[720px]:items-start min-[720px]:text-left">
          <p className="flex items-center gap-[10px] rounded-full border border-solid border-white bg-white/80 px-4 py-2 text-xs font-semibold leading-[normal] text-[#1d1d1d] min-[720px]:text-base">
            <img src={asset("feather-barchart.svg")} alt="" width={14} height={14} className="size-[14px]" />
            Resultaten bij onze klanten
          </p>
          <h2 className="text-[20px] min-[720px]:text-[28px] min-[1240px]:text-[clamp(34px,4.5vw,56px)] font-black uppercase leading-[0.96] tracking-[-0.02em] min-[720px]:leading-[1.05] min-[720px]:tracking-[-0.01em]">
            <span className="block">Meer kandidaten aan tafel,</span>
            <span className="block text-[#fc682e]">zonder extra recruiters.</span>
          </h2>
        </div>

        <div className="hidden min-[1800px]:block">
          <Dashboard v="lg" />
        </div>
        <div className="hidden min-[1240px]:max-[1799px]:block">
          <Dashboard v="md" />
        </div>
        <div className="min-[1240px]:hidden">
          <DashboardStroom />
        </div>
        <p className="text-center text-xs leading-[1.5] text-[rgba(255,255,255,0.62)] min-[720px]:text-left min-[720px]:text-sm">
          Cijfers uit de klantcases van Connex, het Openbaar Ministerie en ThermoSolutions.
        </p>
      </div>
    </Onthul>
  );
}
