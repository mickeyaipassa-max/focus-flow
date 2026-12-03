import type { Metadata } from "next";
import { FIELDS, img } from "../data";
import { BackLink, Checklist, Nav } from "../components/ui";
import { JoinForm } from "./JoinForm";

export const metadata: Metadata = {
  title: "Join the Club",
  description: "Sign up for the Metstrade Young Professionals Club: stories, invitations and opportunities in maritime.",
};

const PERKS = [
  "Invitations to the Young Professionals Day at Metstrade",
  "New career stories and “60 seconds with…” shorts first",
  "Meetups and company visits with people working in boating",
  "Internships and jobs that match your field, as they come in",
];

/** Sign-up for the Young Professionals Club — the campaign’s main conversion. */
export default async function JoinTheClub({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const f = sp.field;
  const field = typeof f === "string" && /^\d$/.test(f) && Number(f) < FIELDS.length ? f : "";

  return (
    <section className="yp-hero yp-join" style={{ backgroundImage: `url(${img("people")})` }}>
      <Nav />
      <div className="yp-container yp-join__grid">
        <div className="yp-join__copy">
          <BackLink />
          <p className="yp-eyebrow">Young Professionals Club</p>
          <h1 className="yp-hero-title">Join the Club</h1>
          <p className="yp-hero__intro">
            Get to know the people building the boats of tomorrow, and find out where your skills could take you.
          </p>
          <div className="yp-join__perks">
            <Checklist items={PERKS} />
          </div>
        </div>
        <JoinForm initialField={field} />
      </div>
    </section>
  );
}
