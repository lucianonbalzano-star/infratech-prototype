/** Placeholder document register. No files are attached in the prototype. */
import { automotive } from "@/content/automotive";
import { controls } from "@/content/controls";
import { heaters } from "@/content/heaters";
import type { DocType, RoleSlug } from "@/lib/routes";
import type { Doc } from "@/lib/types";

export const docTypeLabels: Record<DocType, string> = {
  "installation-guide": "Installation guide",
  "spec-sheet": "Specification sheet",
  bim: "BIM",
  cad: "CAD",
  revit: "Revit",
  "wiring-diagram": "Wiring diagram",
  brochure: "Brochure",
  "design-guide": "Design guide",
  warranty: "Warranty",
  "three-part-spec": "3-part specification",
  "marketing-assets": "Marketing assets",
};

const formats: Record<DocType, Doc["format"]> = {
  "installation-guide": "PDF",
  "spec-sheet": "PDF",
  bim: "IFC",
  cad: "DWG",
  revit: "RFA",
  "wiring-diagram": "PDF",
  brochure: "PDF",
  "design-guide": "PDF",
  warranty: "PDF",
  "three-part-spec": "DOCX",
  "marketing-assets": "ZIP",
};

const audiences: Record<DocType, RoleSlug[]> = {
  "installation-guide": ["installers-electricians", "dealers-distributors", "builders"],
  "spec-sheet": ["designers", "installers-electricians", "smart-home-integrators", "builders", "dealers-distributors"],
  bim: ["designers", "builders"],
  cad: ["designers", "builders"],
  revit: ["designers", "builders"],
  "wiring-diagram": ["installers-electricians", "smart-home-integrators"],
  brochure: ["dealers-distributors", "designers"],
  "design-guide": ["designers", "builders", "smart-home-integrators"],
  warranty: ["dealers-distributors", "installers-electricians"],
  "three-part-spec": ["designers", "builders"],
  "marketing-assets": ["dealers-distributors", "designers", "builders"],
};

let index = 0;

function doc(product: string | null, name: string, type: DocType): Doc {
  index += 1;
  // Deterministic placeholder size and date.
  const size = `${(((index * 37) % 90) / 10 + 0.4).toFixed(1)} MB`;
  const month = String(((index * 5) % 11) + 1).padStart(2, "0");
  const day = String(((index * 11) % 27) + 1).padStart(2, "0");
  return {
    id: `${product ?? "general"}-${type}-${index}`,
    title: `${name} ${type === "bim" || type === "cad" ? `${docTypeLabels[type]} file` : docTypeLabels[type].toLowerCase()}`,
    product,
    type,
    format: formats[type],
    size,
    updated: `2026-${month}-${day}`,
    audiences: audiences[type],
  };
}

const heaterTypes: DocType[] = ["bim", "cad", "revit", "marketing-assets", "spec-sheet", "installation-guide", "three-part-spec", "wiring-diagram"];
const panelTypes: DocType[] = ["marketing-assets", "spec-sheet", "installation-guide", "wiring-diagram"];

export const documents: Doc[] = [
  ...heaters.flatMap((h) => heaterTypes.map((type) => doc(h.slug, h.name, type))),
  ...controls.flatMap((c) => panelTypes.map((type) => doc(c.slug, c.name, type))),
  ...automotive.flatMap((a) => panelTypes.map((type) => doc(a.slug, a.name, type))),
  ...["Residential heating", "Commercial heating", "Controls", "Coastal and Marine UpGrade"].map((n) => doc(null, n, "brochure")),
  ...["Mounting and placement", "Recessed ceiling planning", "Zone control"].map((n) => doc(null, n, "design-guide")),
  doc(null, "Infratech limited", "warranty"),
];

export const getDoc = (id: string) => documents.find((d) => d.id === id);
