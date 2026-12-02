import type { Metadata } from "next";
import Link from "next/link";
import { BASE, FIELDS, FIELD_ROLES, img } from "../data";
import { Arrow, BackLink, Button, Nav } from "../components/ui";

export const metadata: Metadata = { title: "Explore Careers" };

/** 07 Explore Careers — Figma 25:1131 */
export default function ExploreCareers() {
  return (
    <>
      <section className="yp-hero yp-careers-hero" style={{ backgroundImage: `url(${img("underwater")})` }}>
        <Nav />
        <div className="yp-container">
          <div className="yp-hero__content">
            <BackLink />
            <p className="yp-eyebrow">Young Professionals Club</p>
            <h1 className="yp-hero-title">Explore Careers</h1>
            <p className="yp-hero__intro">Find a field that fits your skills and see the work in practice.</p>
          </div>
          <div className="yp-fields">
            {FIELDS.map((f, i) => (
              <Link key={f} href={`${BASE}?field=${i}#directory`} className="yp-glass">
                <p className="yp-eyebrow yp-eyebrow--small">{String(i + 1).padStart(2, "0")}</p>
                <h2>{f}</h2>
                <p>{FIELD_ROLES[i]}</p>
                <span className="yp-link">
                  <span>Browse stories and guides</span>
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="yp-band">
        <div className="yp-container yp-band__inner">
          <div>
            <p className="yp-eyebrow yp-eyebrow--ink">Not sure where you fit?</p>
            <h2>See how others found their way in, or ask the community.</h2>
          </div>
          <Button href={`${BASE}/stories`} variant="secondary">
            Career Stories
          </Button>
          <Button href={`${BASE}/community`}>Join the Community</Button>
        </div>
      </section>
    </>
  );
}
