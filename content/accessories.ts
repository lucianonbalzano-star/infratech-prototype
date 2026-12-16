import { href, type AccessorySlug, type HeaterSlug } from "@/lib/routes";

/** Accessories and upgrades. Copy and specs are illustrative placeholders. */
export type Accessory = {
  slug: AccessorySlug;
  name: string;
  label: string;
  summary: string;
  title: string;
  body: string;
  bestFor: string[];
  facts: [string, string][];
  heaters: HeaterSlug[];
  related?: { label: string; href: string };
};

export const accessoriesIntro = "Finish your heater with Motif fascias, mounting hardware, or coastal upgrades.";

export const accessories: Accessory[] = [
  {
    slug: "motif-fascias",
    name: "Motif fascias",
    label: "Decorative fascia",
    summary: "Four decorative fascia designs for the C-Series heater.",
    title: "Four ways to dress the C-Series.",
    body: "Add a decorative Motif fascia to a C-Series heater so the heating follows the pattern, color, and materials of the space.",
    bestFor: ["Restaurants and hotel terraces", "Design-led homes", "Projects with a defined material palette"],
    facts: [
      ["Designs", "4 fascia options"],
      ["Works with", "C-Series heaters"],
      ["Finishes", "Standard and custom colors"],
    ],
    heaters: ["c-cd-series", "motif-collection", "comfort-garage-heater"],
    related: { label: "See the Motif Collection", href: href.heater("motif-collection") },
  },
  {
    slug: "mounting-hardware",
    name: "Mounting hardware",
    label: "Brackets, poles, and frames",
    summary: "Brackets, drop poles, floor poles, and flush mount frames for every mount.",
    title: "The right hardware for every mount.",
    body: "Brackets, drop poles, floor-mounted poles, and flush mount frames, each matched to the heater series and the structure you are mounting to.",
    bestFor: ["Ceiling, wall, and pole installations", "Recessed ceilings", "High and open-beam ceilings"],
    facts: [
      ["Includes", "Brackets, poles, and flush mount frames"],
      ["Works with", "All heater series"],
      ["Finish", "Matched to the heater"],
    ],
    heaters: ["sl-series", "c-cd-series", "w-wd-series", "motif-collection"],
    related: { label: "Compare mounting options", href: href.mountingOptions() },
  },
  {
    slug: "marine-upgrade",
    name: "Marine UpGrade",
    label: "Coastal upgrade",
    summary: "316 stainless steel construction for heaters installed near the coast.",
    title: "Built for the coast.",
    body: "Marine UpGrade builds your heater with 316 stainless steel for coastal and waterfront sites. Add it to any mount.",
    bestFor: ["Waterfront homes", "Coastal restaurants and hotels", "Marinas and harbor terraces"],
    facts: [
      ["Material", "316 stainless steel"],
      ["Works with", "Any mount"],
      ["Care", "Plan rinse access"],
    ],
    heaters: ["c-cd-series", "w-wd-series"],
  },
];

export const getAccessory = (slug: string) => accessories.find((a) => a.slug === slug);
