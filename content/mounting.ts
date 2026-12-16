import type { Mount } from "@/lib/routes";

export type MountingOption = {
  value: Mount;
  label: string;
  trade: string;
  clearance: string;
  /** Mini detail page copy. Values are illustrative placeholders. */
  detail: { title: string; body: string; bestFor: string[]; facts: [string, string][] };
};

/** Marine UpGrade is not a mount: it is an upgrade added to any mount (see content/accessories.ts). */
export const coastLine = {
  install: "Installing near the coast? Add Marine UpGrade, with 316 stainless steel, to any mount.",
  build: "Building near the coast? Add Marine UpGrade, with 316 stainless steel, to any mount, plus rinse access.",
};

export const mounting: MountingOption[] = [
  {
    value: "under-ceiling",
    label: "Under the ceiling",
    trade: "Ceiling Mount",
    clearance: "6 in to ceiling, 7–9 ft above floor",
    detail: {
      title: "Heat from the ceiling you already have.",
      body: "Mount the heater directly under a covered patio, porch, or pergola ceiling and aim heat down toward the seats.",
      bestFor: ["Covered patios and porches", "Pergolas with a solid roof", "Restaurant and hotel terraces"],
      facts: [
        ["Clearance", "6 in to the ceiling"],
        ["Mounting height", "7–9 ft above the floor"],
        ["Structure", "Joist, beam, or blocking"],
      ],
    },
  },
  {
    value: "recessed-ceiling",
    label: "Recessed in the ceiling",
    trade: "Flush Mount",
    clearance: "7 in cavity depth, 8–10 ft above floor",
    detail: {
      title: "Heating that sits flush with the ceiling.",
      body: "Recess the heater into the ceiling with a flush mount frame for a clean, built-in finish. Plan the cavity before the ceiling closes.",
      bestFor: ["New builds and remodels", "Covered outdoor rooms", "Projects where sightlines matter"],
      facts: [
        ["Cavity depth", "7 in"],
        ["Mounting height", "8–10 ft above the floor"],
        ["Ceiling", "Flat ceilings only"],
      ],
    },
  },
  {
    value: "wall",
    label: "On a wall",
    trade: "Wall Mount",
    clearance: "12 in below ceiling, 7–9 ft above floor",
    detail: {
      title: "Warmth from the wall, aimed at the seats.",
      body: "Mount the heater on an exterior wall or column and angle it toward the seating area. Ideal where there is no overhead structure.",
      bestFor: ["Open patios along the house", "Sidewalk dining", "Balconies and rooftops"],
      facts: [
        ["Clearance", "12 in below any ceiling above"],
        ["Mounting height", "7–9 ft above the floor"],
        ["Structure", "Masonry, framing, or column"],
      ],
    },
  },
  {
    value: "high-ceiling",
    label: "From a high ceiling",
    trade: "Drop Pole Mount",
    clearance: "Drop to 8–10 ft above floor",
    detail: {
      title: "Bring the heat down from a high ceiling.",
      body: "A drop pole lowers the heater from a tall or open-beam ceiling to the height where heat reaches the people below.",
      bestFor: ["Vaulted and open-beam ceilings", "Pavilions and event spaces", "Stadium suites and concourses"],
      facts: [
        ["Drop height", "To 8–10 ft above the floor"],
        ["Pole length", "Cut to the ceiling height"],
        ["Ceiling", "Flat, sloped, or open-beam"],
      ],
    },
  },
  {
    value: "pole",
    label: "On a floor-mounted pole",
    trade: "Pole Mount",
    clearance: "7–8 ft pole height, 3 ft side clearance",
    detail: {
      title: "Heat where there is nothing to mount to.",
      body: "A floor-mounted pole puts heat in the middle of an open space, next to a fire pit, a pool lounge, or a row of tables.",
      bestFor: ["Open terraces and lawns", "Pool lounges", "Fire pit seating"],
      facts: [
        ["Pole height", "7–8 ft"],
        ["Side clearance", "3 ft"],
        ["Base", "Surface or in-ground anchor"],
      ],
    },
  },
];

export const getMounting = (value: Mount): MountingOption => mounting.find((m) => m.value === value)!;
