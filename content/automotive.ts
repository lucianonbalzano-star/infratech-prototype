/** Automotive products are placeholders; wattages and work areas are illustrative. */
import type { AutomotiveSlug, ControlSlug } from "@/lib/routes";
import type { Coverage, Feature } from "@/content/heaters";

export const automotiveUses = [
  { value: "paint-curing", label: "Paint curing" },
  { value: "shop-comfort", label: "Shop comfort" },
  { value: "detailing", label: "Detailing" },
] as const;
export type AutomotiveUse = (typeof automotiveUses)[number]["value"];

export type AutomotiveProduct = {
  slug: AutomotiveSlug;
  name: string;
  label: string;
  summary: string;
  uses: AutomotiveUse[];
  wattages: number[];
  coverage: Record<number, Coverage>;
  elements: ("single" | "dual")[];
  section: { height: string; depth: string };
  compatibleControls: ControlSlug[];
  detail: { eyebrow: string; title: string; body: string; overview: string; features: Feature[] };
};

const area = (sqft: number, areaFt: [number, number], lengthIn: number, mountHeightFt: string): Coverage => ({
  sqft,
  areaFt,
  lengthIn,
  mountHeightFt,
  voltage: "240V",
});

const features = (name: string, a: string, b: string, c: string, d: string): Feature[] => [
  { title: "Positioning", text: a, image: `Image: ${name} positioned beside a vehicle` },
  { title: "Finish and build", text: b, image: `Image: ${name} housing detail` },
  { title: "Heat outputs", text: c, image: `Image: ${name} aimed at a body panel` },
  { title: "Shop workflow", text: d, image: `Image: technician working near ${name}` },
];

export const automotive: AutomotiveProduct[] = [
  {
    slug: "mobile-curing-stand",
    name: "Mobile Curing Stand",
    label: "Paint curing",
    summary: "A rolling infrared stand for focused curing on panels and spot repairs.",
    uses: ["paint-curing"],
    wattages: [1500, 3000],
    coverage: { 1500: area(8, [2, 4], 33, "2–3 ft from panel"), 3000: area(16, [4, 4], 39, "2–3 ft from panel") },
    elements: ["single", "dual"],
    section: { height: "8 in", depth: "8 in" },
    compatibleControls: ["enhanced-timer-package", "inf-input-regulators"],
    detail: {
      eyebrow: "Mobile Curing Stand · Rolling stand",
      title: "Bring curing heat to the panel.",
      body: "Roll the heater to the repair and set the distance. Your coating supplier can confirm cure times and distances for each product.",
      overview: "The Mobile Curing Stand directs infrared heat at a panel or repair area, so you can cure right where the work is.",
      features: features("Mobile Curing Stand", "Adjustable height and angle on a rolling base.", "A durable shop finish.", "Outputs for spot repairs through full panels.", "Moves between bays without fixed wiring runs."),
    },
  },
  {
    slug: "shop-bay-heater",
    name: "Shop Bay Heater",
    label: "Shop comfort",
    summary: "Overhead infrared heat aimed at the work bay, not the whole building.",
    uses: ["shop-comfort"],
    wattages: [3000, 4000, 6000],
    coverage: { 3000: area(96, [8, 12], 39, "9–10 ft"), 4000: area(128, [8, 16], 61, "9–11 ft"), 6000: area(160, [8, 20], 61, "10–12 ft") },
    elements: ["dual"],
    section: { height: "8 1/8 in", depth: "8 1/4 in" },
    compatibleControls: ["value-controls", "enhanced-timer-package", "custom-controls"],
    detail: {
      eyebrow: "Shop Bay Heater · Ceiling mount",
      title: "Steady heat for the work bay.",
      body: "Warm the people and surfaces in the bay, even when the doors keep opening.",
      overview: "A ceiling or wall mounted electric infrared heater for service bays. It heats in the path of the element rather than warming the air.",
      features: features("Shop Bay Heater", "Mounted overhead to keep the floor and lift area clear.", "A robust housing for shop use.", "Higher capacities for taller bays.", "Zone each bay so you heat only where work happens."),
    },
  },
  {
    slug: "detail-bay-panel",
    name: "Detail Bay Panel",
    label: "Detailing",
    summary: "Wall-mounted infrared panels for drying and comfort in detail areas.",
    uses: ["detailing", "shop-comfort"],
    wattages: [1500, 2000, 3000],
    coverage: { 1500: area(48, [6, 8], 33, "6–7 ft"), 2000: area(60, [6, 10], 39, "6–7 ft"), 3000: area(96, [8, 12], 39, "7–8 ft") },
    elements: ["single"],
    section: { height: "6 1/2 in", depth: "4 3/4 in" },
    compatibleControls: ["simple-on-off-switches", "enhanced-timer-package"],
    detail: {
      eyebrow: "Detail Bay Panel · Wall mount",
      title: "Keep detail work comfortable and moving.",
      body: "Mount along the wall to warm the people and surfaces in the detail area.",
      overview: "A slim electric infrared panel for detail areas, where steady warmth helps people work and surfaces dry.",
      features: features("Detail Bay Panel", "Wall mounted along one or both sides of the bay.", "An easy-to-wipe finish.", "Compact capacities for a single vehicle space.", "Timers help match heat to each job."),
    },
  },
];

export const getAutomotive = (slug: string) => automotive.find((a) => a.slug === slug);
