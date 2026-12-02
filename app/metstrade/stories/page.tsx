import type { Metadata } from "next";
import { ITEMS, LINKEDIN } from "../data";
import { Button, DetailHero } from "../components/ui";
import { Directory } from "../components/Directory";

export const metadata: Metadata = { title: "Career Stories" };

/** 06 Career Stories — Figma 23:891 */
export default function CareerStories() {
  return (
    <>
      <DetailHero
        image="engineer"
        eyebrow="Young Professionals Club"
        title="Career Stories"
        intro="See how people found their way into boating and what they did next."
      />
      <section className="yp-directory">
        <div className="yp-container">
          <Directory items={ITEMS.filter((i) => i.type === 1)} showType={false} />
        </div>
      </section>
      <section className="yp-band">
        <div className="yp-container yp-band__inner">
          <div>
            <p className="yp-eyebrow yp-eyebrow--ink">Join the Community</p>
            <h2>Ask the people behind these stories how they got in</h2>
          </div>
          <Button href={LINKEDIN}>Visit the LinkedIn group</Button>
        </div>
      </section>
    </>
  );
}
