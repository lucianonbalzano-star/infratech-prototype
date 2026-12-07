/** All wattages and coverage values are illustrative placeholders. */
import type { ControlSlug, HeaterSlug, Mount } from "@/lib/routes";

export type Coverage = {
  sqft: number;
  /** Depth x width of the heated area, in feet. */
  areaFt: [number, number];
  lengthIn: number;
  mountHeightFt: string;
  voltage: string;
};

export type Feature = { title: string; text: string; image: string };

export type Heater = {
  slug: HeaterSlug;
  name: string;
  mountLabel: string;
  summary: string;
  mounts: Mount[];
  elements: ("single" | "dual")[];
  wattages: number[];
  coverage: Record<number, Coverage>;
  compatibleControls: ControlSlug[];
  /** Cross-section in inches, for the line drawing. */
  section: { height: string; depth: string };
  detail: { eyebrow: string; title: string; body: string; overview: string; features: Feature[] };
};

const base: Record<number, Coverage> = {
  1500: { sqft: 48, areaFt: [6, 8], lengthIn: 33, mountHeightFt: "7–8 ft", voltage: "120V or 240V" },
  2000: { sqft: 60, areaFt: [6, 10], lengthIn: 39, mountHeightFt: "7–8 ft", voltage: "240V" },
  3000: { sqft: 96, areaFt: [8, 12], lengthIn: 39, mountHeightFt: "8–9 ft", voltage: "240V" },
  4000: { sqft: 128, areaFt: [8, 16], lengthIn: 61, mountHeightFt: "8–10 ft", voltage: "240V" },
  6000: { sqft: 160, areaFt: [8, 20], lengthIn: 61, mountHeightFt: "9–11 ft", voltage: "240V or 480V" },
};

const coverageFor = (wattages: number[]) => Object.fromEntries(wattages.map((w) => [w, base[w]]));

const features = (name: string, versatile: string, finish: string, output: string, profile: string): Feature[] => [
  { title: "Versatile installation", text: versatile, image: `Image: ${name} mounted on a beam` },
  { title: "Colors & fascia options", text: finish, image: `Image: ${name} finish samples side by side` },
  { title: "Flexible heat outputs", text: output, image: `Image: ${name} warming a dining table` },
  { title: "Refined low-profile design", text: profile, image: `Image: ${name} side profile detail` },
];

function heater(data: Omit<Heater, "coverage">): Heater {
  return { ...data, coverage: coverageFor(data.wattages) };
}

export const heaters: Heater[] = [
  heater({
    slug: "sl-series",
    name: "SL-Series",
    mountLabel: "Slim surface mount",
    summary: "A slim, single-element profile for wall or ceiling mounting.",
    mounts: ["under-ceiling", "wall", "pole", "high-ceiling"],
    elements: ["single"],
    wattages: [1500, 2000, 3000, 4000],
    compatibleControls: ["home-management-systems", "solid-state-control-packages", "universal-control-packages"],
    section: { height: "6 1/2 in", depth: "4 3/4 in" },
    detail: {
      eyebrow: "SL-Series · Surface mount",
      title: "Slim profile, generous warmth.",
      body: "Mounted discreetly above the table, the SL-Series keeps guests warm through every course. Our team is here to help you choose the right capacity, mounting height, and controls.",
      overview:
        "The SL-Series is an electric infrared heater with a narrow body and a single element. It directs heat toward seats and work areas from a ceiling, wall or pole, and each one is hand-built in the USA.",
      features: features(
        "SL-Series",
        "Mount it under a ceiling, on a wall, on a pole, or suspended from a high ceiling with the matching accessory.",
        "Choose a powder-coated finish and fascia that sit comfortably with the beams and trim around it.",
        "Pick the capacity that suits the seating area, mounting height and exposure.",
        "The narrow body keeps the ceiling line calm while the elements give a soft visible glow.",
      ),
    },
  }),
  heater({
    slug: "c-cd-series",
    name: "C/CD-Series",
    mountLabel: "Flexible surface mount",
    summary: "Single and dual element heaters with flexible mounting and finish options.",
    mounts: ["under-ceiling", "wall", "pole", "high-ceiling", "coastal-marine"],
    elements: ["single", "dual"],
    wattages: [1500, 2000, 3000, 4000, 6000],
    compatibleControls: ["universal-control-packages", "value-controls", "duplex-stack-switches"],
    section: { height: "8 1/8 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "C/CD-Series · Surface mount",
      title: "Warmth that adapts to the way you gather.",
      body: "Choose single or dual elements, then mount where the seating needs heat. A coastal option is available for salt air.",
      overview:
        "C/CD-Series covers a wide range of layouts with single element (C) and dual element (CD) electric infrared heaters. It suits patios, terraces and venues where mounting positions vary.",
      features: features(
        "C/CD-Series",
        "Surface, wall, pole and drop pole mounting, plus the Marine UpGrade for coastal sites.",
        "Standard and custom colors, with decorative fascias available through Motif Collection.",
        "Single and dual element models cover small corners through large dining areas.",
        "A compact housing that reads as part of the architecture, not an add-on.",
      ),
    },
  }),
  heater({
    slug: "w-wd-series",
    name: "W/WD-Series",
    mountLabel: "Flush mount",
    summary: "Single and dual element heaters, including recessed flush mount installations.",
    mounts: ["recessed-ceiling", "under-ceiling", "wall", "pole", "coastal-marine"],
    elements: ["single", "dual"],
    wattages: [1500, 2000, 3000, 4000, 6000],
    compatibleControls: ["home-management-systems", "universal-control-packages", "inf-input-regulators"],
    section: { height: "7 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "W/WD-Series · Flush mount",
      title: "Heating that sits flush with your ceiling.",
      body: "Recess the heater into a covered patio ceiling for an integrated finish. Plan the cavity before the ceiling closes.",
      overview:
        "W/WD-Series electric infrared heaters can be recessed into a ceiling with a flush mount frame or surface mounted. Single (W) and dual element (WD) models support a range of seating layouts.",
      features: features(
        "W/WD-Series",
        "Recessed with a flush mount frame, or mounted under the ceiling, on a wall or on a pole.",
        "Frames and fascias in finishes chosen to match soffits, trim and metalwork.",
        "Single and dual element models for different areas and exposures.",
        "A recessed face keeps sightlines open across the room.",
      ),
    },
  }),
  heater({
    slug: "motif-collection",
    name: "Motif Collection",
    mountLabel: "Decorative fascia",
    summary: "Decorative fascias for compatible C/CD heaters, chosen to suit the architecture.",
    mounts: ["under-ceiling", "wall", "pole", "high-ceiling"],
    elements: ["single", "dual"],
    wattages: [2000, 3000, 4000, 6000],
    compatibleControls: ["universal-control-packages", "enhanced-timer-package", "custom-controls"],
    section: { height: "8 1/8 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "Motif Collection · Surface mount",
      title: "Make the heater part of the design.",
      body: "Pair a compatible heater with a patterned fascia. Choose the underlying model for capacity and coverage.",
      overview:
        "Motif Collection adds decorative fascias to compatible C/CD electric infrared heaters, so the heating can follow the pattern, color and material language of the space.",
      features: features(
        "Motif Collection",
        "Follows the mounting options of the underlying C/CD heater.",
        "Patterned fascias in standard and custom finishes for a project-specific look.",
        "Capacity and coverage come from the heater model behind the fascia.",
        "An integrated face that gives the soft glow a defined frame.",
      ),
    },
  }),
  heater({
    slug: "comfort-garage-heater",
    name: "Comfort Garage Heater",
    mountLabel: "Garage surface mount",
    summary: "Focused comfort for a garage workspace. Review bracket and installation requirements.",
    mounts: ["wall", "under-ceiling"],
    elements: ["single"],
    wattages: [1500, 3000, 4000],
    compatibleControls: ["simple-on-off-switches", "value-controls", "enhanced-timer-package"],
    section: { height: "5 1/2 in", depth: "6 in" },
    detail: {
      eyebrow: "Comfort Garage Heater · Wall mount",
      title: "Stay warm at the bench.",
      body: "Direct electric infrared heat toward the spot where you work, from a wall or ceiling bracket.",
      overview:
        "The Comfort Garage Heater warms people and surfaces in its path without moving air around the shop. It is built for focused work areas at home and in small workspaces.",
      features: features(
        "Comfort Garage Heater",
        "Wall and ceiling brackets let you aim heat at the bench or bay.",
        "A practical finish selected for garages and shop interiors.",
        "Compact capacities for a single work zone or a larger bay.",
        "Sits high and out of the way, leaving the floor clear.",
      ),
    },
  }),
];

export const getHeater = (slug: string) => heaters.find((h) => h.slug === slug);
