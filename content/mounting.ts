import type { Mount } from "@/lib/routes";

export type MountingOption = { value: Mount; label: string; trade: string; clearance: string };

/** Clearance notes are illustrative placeholders. */
export const mounting: MountingOption[] = [
  { value: "under-ceiling", label: "Under the ceiling", trade: "Ceiling Mount", clearance: "6 in to ceiling, 7–9 ft above floor" },
  { value: "recessed-ceiling", label: "Recessed in the ceiling", trade: "Flush Mount", clearance: "7 in cavity depth, 8–10 ft above floor" },
  { value: "wall", label: "On a wall", trade: "Wall Mount", clearance: "12 in below ceiling, 7–9 ft above floor" },
  { value: "high-ceiling", label: "Suspended from a high ceiling", trade: "Drop Pole Mount", clearance: "Drop to 8–10 ft above floor" },
  { value: "pole", label: "On a floor-mounted pole", trade: "Pole Mount", clearance: "7–8 ft pole height, 3 ft side clearance" },
  { value: "coastal-marine", label: "Coastal & Marine Areas", trade: "Marine UpGrade (316 stainless steel)", clearance: "Same as the chosen mount, plus rinse access" },
];

export const getMounting = (value: Mount): MountingOption => mounting.find((m) => m.value === value)!;
