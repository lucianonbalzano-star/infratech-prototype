/** All wattages and coverage values are illustrative placeholders. */
import type { AccessorySlug, ControlSlug, HeaterSlug, Mount } from "@/lib/routes";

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
  /** Accessories and upgrades offered for this heater. */
  accessories: AccessorySlug[];
  /** Spec rows for single-model products. */
  specs?: [string, string][];
  detail: { eyebrow: string; title: string; body: string; overviewTitle: string; overview: string; features: Feature[] };
};

const base: Record<number, Coverage> = {
  1500: { sqft: 48, areaFt: [6, 8], lengthIn: 33, mountHeightFt: "7–8 ft", voltage: "120V or 240V" },
  2000: { sqft: 60, areaFt: [6, 10], lengthIn: 39, mountHeightFt: "7–8 ft", voltage: "240V" },
  3000: { sqft: 96, areaFt: [8, 12], lengthIn: 39, mountHeightFt: "8–9 ft", voltage: "240V" },
  4000: { sqft: 128, areaFt: [8, 16], lengthIn: 61, mountHeightFt: "8–10 ft", voltage: "240V" },
  6000: { sqft: 160, areaFt: [8, 20], lengthIn: 61, mountHeightFt: "9–11 ft", voltage: "240V or 480V" },
};

const coverageFor = (wattages: number[]) => Object.fromEntries(wattages.map((w) => [w, base[w]]));

const features = (
  name: string,
  versatile: string,
  finish: string,
  output: string,
  profile: string,
  titles: [string, string, string, string] = ["Versatile installation", "Colors & fascia options", "Heat output for every space", "Refined low-profile design"],
): Feature[] => [
  { title: titles[0], text: versatile, image: `Image: ${name} mounted on a beam` },
  { title: titles[1], text: finish, image: `Image: ${name} finish samples side by side` },
  { title: titles[2], text: output, image: `Image: ${name} warming a dining table` },
  { title: titles[3], text: profile, image: `Image: ${name} side profile detail` },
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
    accessories: ["mounting-hardware"],
    section: { height: "6 1/2 in", depth: "4 3/4 in" },
    detail: {
      eyebrow: "SL-Series · Surface mount",
      title: "Slim profile, generous warmth.",
      overviewTitle: "Clean lines. Serious heat.",
      body: "Mounted discreetly above the table, the SL-Series keeps guests warm through every course. Our team is here to help you choose the right capacity, mounting height, and controls.",
      overview:
        "The SL-Series is an electric infrared heater with a narrow body and a single element. It directs heat toward seats and work areas from a ceiling, wall or pole, and each one is hand-built in the USA.",
      features: features(
        "SL-Series",
        "Mount it under a ceiling, on a wall, on a pole, or suspended from a high ceiling with the matching accessory.",
        "Choose a powder-coated finish that sits comfortably with the beams and trim around it.",
        "Pick the capacity that suits the seating area, mounting height, and exposure.",
        "The narrow body keeps the ceiling line calm while the elements give a soft visible glow.",
        ["Versatile installation", "Colors and finishes", "Heat output for every space", "Refined low-profile design"],
      ),
    },
  }),
  heater({
    slug: "c-cd-series",
    name: "C/CD-Series",
    mountLabel: "Flexible surface mount",
    summary: "Single and dual element heaters with flexible mounting and finish options.",
    mounts: ["under-ceiling", "wall", "pole", "high-ceiling"],
    elements: ["single", "dual"],
    wattages: [1500, 2000, 3000, 4000, 6000],
    compatibleControls: ["universal-control-packages", "home-management-systems", "solid-state-control-packages"],
    accessories: ["motif-fascias", "mounting-hardware", "marine-upgrade"],
    section: { height: "8 1/8 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "C/CD-Series · Single or dual element",
      title: "Our most versatile heater, built your way.",
      body: "Choose the heat output and heat coverage your space needs, from a quiet corner to a full dining area, then mount it where you need it, from wall and ceiling to pole and beam. Near the coast? Add Marine UpGrade.",
      overviewTitle: "One heater. Every way to mount it.",
      overview:
        "C/CD-Series covers a wide range of layouts with single element (C) and dual element (CD) electric infrared heaters. It suits patios, terraces and venues where mounting positions vary.",
      features: features(
        "C/CD-Series",
        "Ceiling, wall, pole, and drop pole mounting, with Marine UpGrade available for coastal sites.",
        "Standard and custom colors, with decorative fascias available through Motif Collection.",
        "From 1,500W to 6,000W, single element (C) and dual element (CD) models cover small corners through large dining areas.",
        "A compact housing that reads as part of the architecture, not an add-on.",
      ),
    },
  }),
  heater({
    slug: "w-wd-series",
    name: "W/WD-Series",
    mountLabel: "Flush mount",
    summary: "Single and dual element heaters, including recessed flush mount installations.",
    mounts: ["recessed-ceiling", "under-ceiling", "wall", "pole"],
    elements: ["single", "dual"],
    wattages: [1500, 2000, 3000, 4000, 6000],
    compatibleControls: ["home-management-systems", "universal-control-packages", "solid-state-control-packages"],
    accessories: ["mounting-hardware", "marine-upgrade"],
    section: { height: "7 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "W/WD-Series · Flush mount",
      title: "Flush-mounted heaters.",
      body: "Recess the heater into a covered patio ceiling for a built-in finish, or mount it on a surface. Plan the cavity before the ceiling closes.",
      overviewTitle: "Built into the ceiling, not added to it.",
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
    mountLabel: "C-Series with decorative fascia",
    summary: "The C-Series heater with four decorative fascia options.",
    mounts: ["under-ceiling", "wall", "pole", "high-ceiling"],
    elements: ["single", "dual"],
    wattages: [2000, 3000, 4000, 6000],
    compatibleControls: ["universal-control-packages", "home-management-systems", "solid-state-control-packages"],
    accessories: ["motif-fascias", "mounting-hardware"],
    section: { height: "8 1/8 in", depth: "8 1/4 in" },
    detail: {
      eyebrow: "Motif Collection · C-Series heater",
      title: "Our most versatile heater, plus four options for decorative fascia.",
      body: "Motif Collection is the C-Series heater with a choice of four decorative fascias, so the heating follows the pattern, color, and materials of the space.",
      overviewTitle: "Make the heater part of the design.",
      overview:
        "One heater, the C-Series, dressed in one of four Motif fascias. Capacity, heat coverage, and mounting come from the C-Series; the fascia gives the soft glow a defined frame.",
      features: features(
        "Motif Collection",
        "Mounts like the C-Series: under a ceiling, on a wall, on a pole, or from a drop pole.",
        "Four decorative fascia designs, in standard and custom finishes.",
        "Capacity and heat coverage of the C-Series heater behind the fascia.",
        "An integrated face that gives the soft glow a defined frame.",
        ["Versatile installation", "Four fascia options", "Heat output for every space", "Refined low-profile design"],
      ),
    },
  }),
  heater({
    slug: "comfort-garage-heater",
    name: "Comfort Garage Heater",
    mountLabel: "1500W portable heater",
    summary: "A 1500W portable heater you can take anywhere.",
    mounts: [],
    elements: ["single"],
    wattages: [1500],
    compatibleControls: ["simple-on-off-switches", "value-controls", "universal-control-packages"],
    accessories: ["motif-fascias"],
    specs: [
      ["Model", "21-3004BL · C-1512 Garage Heater (Black)"],
      ["Length", "33 in"],
      ["Power", "1500W"],
      ["Voltage", "120V"],
      ["Current", "12.5 amps"],
      ["Weight", "12 lbs"],
    ],
    section: { height: "5 1/2 in", depth: "6 in" },
    detail: {
      eyebrow: "Comfort Garage Heater · 1500W portable",
      title: "Take your heater anywhere.",
      body: "A 1500-watt portable infrared heater that goes where you work, from the bench to the bay. Plug it in and feel the warmth in moments.",
      overviewTitle: "One heater, ready wherever you are.",
      overview:
        "The Comfort Garage Heater warms people and surfaces in its path without moving air around the garage. It comes in one model, and the only upgrade is a decorative Motif fascia.",
      features: features(
        "Comfort Garage Heater",
        "Move it from the bench to the bay, or wherever the work is today.",
        "The only upgrade: add a decorative Motif fascia.",
        "One 1500W output, sized for a single work area.",
        "A compact body that is easy to carry and store.",
        ["Portable by design", "Optional Motif fascia", "1500 watts", "Compact and light"],
      ),
    },
  }),
];

export const getHeater = (slug: string) => heaters.find((h) => h.slug === slug);
