import type { Metadata } from "next";
import { BASE, LINKEDIN, img } from "../data";
import { BackLink, Button, Nav } from "../components/ui";

export const metadata: Metadata = { title: "Join the Community" };

const POINTS = ["Meet people working in boating", "Ask about routes into the industry", "Explore your next step with peers"];

/** 08 Join the Community — Figma 25:1238 */
export default function JoinCommunity() {
  return (
    <section className="yp-hero yp-community" style={{ backgroundImage: `url(${img("people")})` }}>
      <Nav />
      <div className="yp-rings" aria-hidden="true">
        {[560, 820, 1080].map((s) => (
          <span key={s} style={{ width: s, height: s }} />
        ))}
      </div>
      <div className="yp-container yp-community__inner">
        <BackLink />
        <p className="yp-eyebrow">Young Professionals Club</p>
        <h1 className="yp-hero-title">Join the Community</h1>
        <p className="yp-hero__intro">
          Meet people working in boating, ask about routes into the industry and explore your next career step with peers.
        </p>
        <div className="yp-lift-actions">
          <Button href={`${BASE}/join`}>Join the Club</Button>
          <Button href={LINKEDIN} variant="on-dark">
            Visit the LinkedIn group
          </Button>
        </div>
        <ul className="yp-points">
          {POINTS.map((p, i) => (
            <li key={p} className="yp-glass">
              <p className="yp-eyebrow yp-eyebrow--small">{String(i + 1).padStart(2, "0")}</p>
              <h2>{p}</h2>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
