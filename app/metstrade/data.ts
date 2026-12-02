/**
 * Content for the Metstrade Young Professionals Club (`/metstrade/*`).
 * Source: Figma file 09JVpW5Zsx4p6lvbSYAxMb, page "Young Professionals Club"
 * (23:702), plus the field/type mapping from the original wireframe.
 *
 * Interviews, quotes and roles are illustrative placeholders. The newsroom
 * facts come from metstrade.com ("Science enables long range electric boating").
 */

export const BASE = "/metstrade";
export const LINKEDIN = "https://www.linkedin.com/groups/12717817/";
export const NEWSROOM_ARTICLE =
  "https://www.metstrade.com/news/next-generation-propulsion/long-range-electric-boating";
export const METSTRADE_SHOW = "https://www.metstrade.com/";

export const FIELDS = [
  "Design & Engineering",
  "Software & Electronics",
  "Boatbuilding & Materials",
  "Service & Maintenance",
  "Marinas & Operations",
  "Sales & Marketing",
] as const;

export const FIELD_ROLES = [
  "Systems engineer and boat designer",
  "Embedded developer and controls engineer",
  "Boatbuilder and composites technician",
  "Marine electrician and refit technician",
  "Marina manager and fleet coordinator",
  "Technical account manager and product marketer",
];

export const TYPES = ["Innovations in Action", "Career Stories", "Themes", "Guides"] as const;

const LINK_LABEL = ["Watch the sea trial", "Read the story", "Explore the theme", "Read the guide"];

export type Item = {
  id: string;
  type: number;
  fields: number[];
  title: string;
  description: string;
  image: string;
  /** Detail page; items without one show as "coming soon". */
  href?: string;
};

export const ITEMS: Item[] = [
  {
    id: "foiling",
    type: 0,
    fields: [0, 1, 2],
    title: "What happens when a boat lifts clear of the water?",
    description: "See a foilboat lift and explore what a sea trial can reveal.",
    image: "foil",
    href: `${BASE}/innovations/foiling-sea-trial`,
  },
  {
    id: "engineer",
    type: 1,
    fields: [0, 1],
    title: "From writing code to testing on the water",
    description: "How a software engineer could move into flight control for boats.",
    image: "engineer",
    href: `${BASE}/stories/software-engineer`,
  },
  {
    id: "electric",
    type: 2,
    fields: [0, 1, 3, 4],
    title: "Electric Propulsion",
    description: "Explore electric boats, charging and the people working on both.",
    image: "wake",
    href: `${BASE}/themes/electric-propulsion`,
  },
  {
    id: "software",
    type: 3,
    fields: [0, 1],
    title: "Which software skills transfer to boating?",
    description: "Find where embedded software, sensors and controls fit in the industry.",
    image: "controls",
    href: `${BASE}/guides/software-skills`,
  },
  {
    id: "quiet",
    type: 0,
    fields: [1, 3, 4],
    title: "What changes when the generator goes quiet?",
    description: "Explore how an on-board battery system changes a night at anchor.",
    image: "night",
  },
  {
    id: "foil-theme",
    type: 2,
    fields: [0, 1, 2],
    title: "Foiling",
    description: "See how foils change the way boats move and what it takes to design them.",
    image: "underwater",
  },
  {
    id: "yard",
    type: 1,
    fields: [2, 3],
    title: "From the workshop to the refit team",
    description: "Explore a route from hands-on maintenance into project work.",
    image: "yard",
  },
  {
    id: "sales",
    type: 3,
    fields: [5],
    title: "How technical sales works in boating",
    description: "See how product knowledge helps customers choose the right equipment.",
    image: "people",
  },
];

export const linkLabel = (item: Item) => LINK_LABEL[item.type];
export const img = (name: string) => `${BASE}/${name}.jpg`;
export const byId = (id: string) => ITEMS.find((i) => i.id === id)!;
