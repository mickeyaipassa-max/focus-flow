import type { Metadata } from "next";
import { BASE, METSTRADE_SHOW, NEWSROOM_ARTICLE, byId, img } from "../../data";
import {
  Button,
  Checklist,
  DetailHero,
  Play,
  Related,
  Section,
  Sections,
  TextLink,
  Tile,
} from "../../components/ui";

export const metadata: Metadata = {
  title: "What happens when a boat lifts clear of the water?",
  description: "See a foilboat lift and explore what a sea trial can reveal.",
};

const TIMELINE = [
  ["In the water", "The hull displaces water. Drag and power draw rise with speed."],
  ["Take-off", "The foils generate enough lift to raise the hull. Power peaks briefly."],
  ["Flight", "The hull flies clear. Flight control holds ride height, pitch and roll."],
  ["Landing", "Speed drops, lift fades and the hull settles back into the water."],
];

const METRICS = [
  ["— kW", "Power draw just before lift-off"],
  ["— kW", "Power draw in stable flight"],
  ["— %", "Difference in energy use"],
  ["— kn", "Speed at take-off"],
  ["— cm", "Ride height above the water"],
  ["— m", "Wave height during the trial"],
];

const SKILLS = [
  [
    "Control software",
    "A flight controller reads height, pitch and roll sensors continuously and adjusts the foils to keep the ride stable.",
    "Embedded developer · Controls engineer",
  ],
  [
    "Composite fabrication",
    "Foils and struts must be light, stiff and precisely shaped. Carbon composites make that possible.",
    "Composites technician · Boatbuilder",
  ],
  [
    "Systems engineering",
    "Hydrodynamics, batteries, motors and sensors have to work as one system on the water.",
    "Systems engineer · Boat designer",
  ],
];

/** 02 Innovation – Foiling sea trial — Figma 24:902 */
export default function FoilingSeaTrial() {
  return (
    <>
      <DetailHero
        image="foil"
        eyebrow="Innovations in Action"
        title="What happens when a boat lifts clear of the water?"
        intro="See a foilboat lift and explore what a sea trial can reveal."
      >
        <a href="#what-changed" className="yp-hero__watch">
          <Play />
          <span>Watch the sea trial · footage of the hull lifting</span>
        </a>
      </DetailHero>

      <Sections>
        <Section n={1} id="what-changed" title="What changed on the water?" kicker="The moment of lift-off, step by step.">
          <p>
            At low speed the boat behaves like any other: the hull sits in the water and pushes it aside. As speed builds,
            the wings beneath the hull start to generate lift, just like an aircraft wing does in air. Within seconds the
            hull rises clear of the surface and only the slender struts and foils stay in the water.
          </p>
          <p>
            That changes almost everything about the ride. Far less of the boat touches the water, so drag drops sharply,
            the motor needs less power to hold the same speed, and the boat glides over small waves instead of slamming
            into them.
          </p>
          <div className="yp-row yp-row--4">
            {TIMELINE.map(([t, d], i) => (
              <Tile key={t} variant="step" label={String(i + 1).padStart(2, "0")} title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
          <h3 className="yp-subhead">Measured on the sea trial</h3>
          <div className="yp-row yp-row--3">
            {METRICS.map(([v, l]) => (
              <div key={l} className="yp-tile">
                <p className="yp-metric">{v}</p>
                <p>{l}</p>
                <span className="yp-pending">Verified result pending</span>
              </div>
            ))}
          </div>
          <p className="yp-note">
            Test conditions to publish with the results: location, date, wind and sea state, water temperature, number of
            people on board and battery state of charge at the start.
          </p>
          <div className="yp-fact">
            <p className="yp-eyebrow">From the Metstrade newsroom</p>
            <h3>420 nautical miles in 24 hours</h3>
            <p>
              In a 2023 endurance challenge, a Candela C8 electric hydrofoil boat covered 420 nautical miles (777 km) in 24
              hours, recharging 20 times along the way. The previous record was 79 miles.
            </p>
            <TextLink href={NEWSROOM_ARTICLE}>Read: Science enables long range electric boating</TextLink>
          </div>
        </Section>

        <Section n={2} title="Why it matters" kicker="What lift-off means beyond the sea trial.">
          <p>
            Foiling is not just a faster way to cross the water. It tackles some of the biggest challenges for electric
            boats at once.
          </p>
          <Checklist
            items={[
              "Longer range: less drag means a battery takes you further on one charge",
              "A calmer ride: the hull flies over small waves instead of slamming into them",
              "Less wake: a smaller wash protects shorelines, moorings and other boats",
              "Quieter on board: electric motors and less hull noise make for a calm trip",
            ]}
          />
        </Section>

        <Section n={3} title="The Skills Behind It" kicker="Three disciplines that make a boat fly.">
          <p>
            A foiling sea trial is teamwork between software, materials and engineering. Each of these fields welcomes
            people who started their career somewhere else.
          </p>
          <div className="yp-row yp-row--3">
            {SKILLS.map(([t, d, m]) => (
              <Tile key={t} label="Skill" title={t} meta={m}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
          <TextLink href={`${BASE}/guides/software-skills`}>Guide to transferable software skills</TextLink>
        </Section>

        <Section n={4} title="Career Story" kicker="The person behind the flight control.">
          <div className="yp-teaser">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img("engineer")} alt="" loading="lazy" />
            <div className="yp-teaser__text">
              <p className="yp-eyebrow yp-eyebrow--ink yp-eyebrow--small">Career Stories</p>
              <h3>From writing code to testing on the water</h3>
              <p>
                She wrote software for screens before she wrote it for boats. Read how transferable skills, one first
                opportunity and a single sea trial changed the direction of her career.
              </p>
              <TextLink href={`${BASE}/stories/software-engineer`}>Read the story</TextLink>
            </div>
          </div>
        </Section>

        <Section n={5} title="Take the Next Step" kicker="Explore the teams and roles behind a project like this.">
          <div className="yp-row yp-row--3">
            <Tile label="Careers" title="Find your field">
              <p>
                Design &amp; Engineering, Software &amp; Electronics or Boatbuilding &amp; Materials: see which roles fit
                your skills.
              </p>
              <div>
                <Button href={`${BASE}/careers`}>Explore Careers</Button>
              </div>
            </Tile>
            <Tile label="Community" title="Ask the people who build them">
              <p>Connect with engineers, builders and young professionals in the Metstrade community on LinkedIn.</p>
              <div>
                <Button href={`${BASE}/community`} variant="secondary">
                  Join the Community
                </Button>
              </div>
            </Tile>
            <Tile label="Metstrade 2027" title="See it for yourself">
              <p>Meet the teams behind foiling and electric boats at RAI Amsterdam, 16–18 November 2027.</p>
              <div>
                <Button href={METSTRADE_SHOW} variant="secondary">
                  Plan your visit
                </Button>
              </div>
            </Tile>
          </div>
        </Section>
      </Sections>

      <Related items={[byId("engineer"), byId("foil-theme"), byId("software")]} />
    </>
  );
}
