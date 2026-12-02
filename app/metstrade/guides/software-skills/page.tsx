import type { Metadata } from "next";
import { BASE, byId } from "../../data";
import {
  Checklist,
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
  title: "Which software skills transfer to boating?",
  description: "Find where embedded software, sensors and controls fit in the industry.",
};

const SYSTEMS = [
  ["Navigation and helm displays", "Chart plotters, touchscreens and autopilots at the helm."],
  ["Propulsion and battery management", "Motor controllers and battery systems that keep power safe and efficient."],
  ["Motion and flight control", "Stabilisers and foil control that keep the ride level."],
  ["Connectivity and monitoring", "Remote diagnostics, apps and fleet dashboards."],
];

const STEPS = [
  ["Map your skills", "Use the table above to see where your experience fits."],
  ["Pick a field", "Software & Electronics or Design & Engineering are natural starting points."],
  ["Talk to people", "Ask the community how others made the move."],
  ["Meet companies", "Visit Metstrade and its Young Professionals programme."],
];

/** 05 Guide – Software skills — Figma 24:1229 */
export default function SoftwareSkillsGuide() {
  return (
    <>
      <DetailHero
        image="controls"
        eyebrow="Guides"
        title="Which software skills transfer to boating?"
        intro="Find where embedded software, sensors and controls fit in the industry."
      />

      <Sections>
        <Section n={1} title="Where software sits on a boat" kicker="More code on board than you might think.">
          <p>
            A modern boat is a network of computers. Software steers, navigates, manages batteries, keeps foils level and
            lets owners check their boat from a phone. Here is where it shows up.
          </p>
          <div className="yp-row yp-row--2">
            {SYSTEMS.map(([t, d]) => (
              <Tile key={t} label="System" title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
        </Section>

        <Section n={2} title="Skills that transfer" kicker="What you already know, and where it’s used.">
          <Table
            head={["Your skill", "Where it’s used on a boat"]}
            rows={[
              ["Embedded C / C++", "Motor controllers, battery management systems, sensors"],
              ["Control theory", "Autopilots, stabilisers and foil flight control"],
              ["Sensor fusion and signal processing", "Motion sensors, ride height, GPS and compass data"],
              ["Data analysis (e.g. Python)", "Sea trial logs, energy use and performance tuning"],
              ["Cloud and IoT", "Remote monitoring, alerts and fleet management"],
              ["UI and UX design", "Helm displays and owner apps"],
              ["Testing and validation", "Simulators, test rigs and sea trials"],
            ]}
          />
        </Section>

        <Section n={3} title="What you’ll need to learn" kicker="The marine-specific part.">
          <Checklist
            items={[
              "Marine networks: NMEA 2000 and CAN bus connect most on-board electronics",
              "Rules and certification: software in boats must meet marine safety standards",
              "A tough environment: salt water, vibration, temperature and moving decks",
              "Working on the water: sea trials are part of the job",
            ]}
          />
        </Section>

        <Section n={4} title="How to make the switch" kicker="Four practical steps.">
          <div className="yp-row yp-row--4">
            {STEPS.map(([t, d], i) => (
              <Tile key={t} variant="step" label={`Step ${i + 1}`} title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
          <NextStepButtons />
        </Section>

        <Section n={5} title="Read the story" kicker="Someone who made the switch.">
          <p>
            From firmware for consumer electronics to flight control for foiling boats: read how one software engineer found
            her way into boating.
          </p>
          <TextLink href={`${BASE}/stories/software-engineer`}>From writing code to testing on the water</TextLink>
        </Section>
      </Sections>

      <Related items={[byId("engineer"), byId("foiling"), byId("electric")]} />
    </>
  );
}
