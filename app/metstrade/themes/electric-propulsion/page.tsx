import type { Metadata } from "next";
import { BASE, NEWSROOM_ARTICLE, byId } from "../../data";
import {
  DetailHero,
  NextStepButtons,
  Related,
  Section,
  Sections,
  Table,
  TextLink,
  Tile,
} from "../../components/ui";

export const metadata: Metadata = {
  title: "Electric Propulsion",
  description: "Explore electric boats, charging and the people working on both.",
};

const FACTS = [
  ["420 nm", "in 24 hours", "A Candela C8 hydrofoil boat set a range record in 2023, recharging 20 times along the way."],
  ["~1,000 km", "on one charge", "TU Delft students drove their solar car Stella Terra through the Sahara on a single battery charge."],
  ["Rubber", "electrolytes", "Researchers at Georgia Tech and KAIST found rubber can make lithium-ion batteries denser and safer."],
];

const TECH = [
  ["Storage", "Batteries and energy density", "More energy per kilogram and per litre means more range without extra weight or space on board."],
  ["Drive", "Electric motors and drivetrains", "Inboard, outboard and pod drives that turn battery power into thrust as efficiently as possible."],
  ["Charging", "Charging infrastructure", "Fast chargers at marinas, often with buffer batteries when the local grid can’t deliver enough power."],
  ["Range", "Fuel cells and range extenders", "Hydrogen fuel cells and solar panels that produce power on board for longer trips."],
];

/** 04 Theme – Electric Propulsion — Figma 24:1145 */
export default function ElectricPropulsion() {
  return (
    <>
      <DetailHero
        image="wake"
        eyebrow="Themes"
        title={
          <span className="yp-editorial">
            Electric
            <br />
            Propulsion
          </span>
        }
        intro="Explore electric boats, charging and the people working on both."
      />

      <Sections>
        <Section n={1} title="What’s changing" kicker="Why electric boating is moving fast.">
          <p>
            Electric drive is one of the biggest shifts in leisure boating. Quiet motors, no exhaust fumes and lower running
            costs make it attractive to owners, marinas and cities with emission rules.
          </p>
          <p>
            The challenge has always been range. Batteries are heavy, charging points on the water are still scarce, and
            boats need a lot of energy to push through water. That is exactly where the innovation is happening now.
          </p>
          <h3 className="yp-subhead">From the Metstrade newsroom</h3>
          <div className="yp-row yp-row--3">
            {FACTS.map(([v, u, d]) => (
              <div key={v} className="yp-tile yp-tile--dark">
                <p className="yp-figure">{v}</p>
                <p className="yp-figure-unit">{u}</p>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <TextLink href={NEWSROOM_ARTICLE}>Read: Science enables long range electric boating</TextLink>
        </Section>

        <Section n={2} title="Key technologies" kicker="Four areas to know.">
          <div className="yp-row yp-row--2">
            {TECH.map(([l, t, d]) => (
              <Tile key={t} label={l} title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
        </Section>

        <Section n={3} title="Who works on it" kicker="Electric boats need many kinds of talent.">
          <p>From the drawing board to the charging berth: these fields and roles make electric boating work.</p>
          <Table
            head={["Field of work", "Typical roles"]}
            rows={[
              ["Design & Engineering", "Systems engineer, naval architect, battery integration engineer"],
              ["Software & Electronics", "Battery management developer, controls engineer, power electronics engineer"],
              ["Service & Maintenance", "Marine electrician, high-voltage technician, refit technician"],
              ["Marinas & Operations", "Marina manager, charging operations coordinator, fleet manager"],
            ]}
          />
          <TextLink href={`${BASE}/careers`}>Explore Careers in these fields</TextLink>
        </Section>

        <Section n={4} title="See it in practice" kicker="Innovations and stories in this theme.">
          <p>
            See what changes when the generator goes quiet at anchor, and which software skills help make electric boats
            smarter.
          </p>
          <div className="yp-links">
            <TextLink href={`${BASE}?type=0#directory`}>What changes when the generator goes quiet?</TextLink>
            <TextLink href={`${BASE}/guides/software-skills`}>Which software skills transfer to boating?</TextLink>
          </div>
        </Section>

        <Section n={5} title="Take the Next Step" kicker="Find your place in electric boating.">
          <NextStepButtons />
        </Section>
      </Sections>

      <Related items={[byId("quiet"), byId("software")]} />
    </>
  );
}
