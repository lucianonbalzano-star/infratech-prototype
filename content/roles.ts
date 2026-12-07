import { href, type DocTypeParam, type RoleSlug } from "@/lib/routes";
import type { Cta } from "@/lib/types";

export type Role = {
  slug: RoleSlug;
  name: string;
  cardText: string;
  title: string;
  body: string;
  cta: Cta;
  /** Overrides the default "Talk to an expert" second CTA. */
  secondaryCta?: Cta;
  /** Who the page is for, shown under the hero text. */
  who?: string;
  testimonial: { quote: string; attribution: string };
  support: { title: string; text: string }[];
  quickLinks: { label: string; type?: DocTypeParam }[];
  program: { eyebrow: string; title: string; text: string; links: { label: string; href: string }[] };
};

export const roles: Role[] = [
  {
    slug: "designers",
    name: "Designers",
    who: "For architects, interior designers, landscape architects, and electrical and mechanical engineers.",
    cardText: "Free BIM, CAD and Revit files, 3-part specs, and submittals.",
    title: "Put heating in the first sketch.",
    body: "Plan electric outdoor heating with the ceiling, structure and finishes, and keep the design intent intact from concept to bidding.",
    cta: { label: "Download BIM, CAD & Revit", href: href.library({ type: "bim-cad-revit", audience: "designers" }) },
    secondaryCta: { label: "Build a submittal", href: href.submittalBuilder() },
    testimonial: { quote: "Having placement and drawings early let us keep the ceiling the way we drew it.", attribution: "Sample architect, placeholder studio" },
    support: [
      { title: "Free model files", text: "BIM, CAD and Revit files by series. Download them without a form and place them in your schematic drawings." },
      { title: "3-part specifications", text: "Ready-to-edit specifications for the construction documents, with spec sheets for every model." },
      { title: "Submittal Builder", text: "Assemble specs, drawings and model files into one package for the owner and contractor." },
    ],
    quickLinks: [
      { label: "BIM, CAD & Revit", type: "bim-cad-revit" },
      { label: "3-part specifications", type: "three-part-spec" },
      { label: "Specification sheets", type: "spec-sheet" },
      { label: "Design guides", type: "design-guide" },
    ],
    program: {
      eyebrow: "Continuing Education",
      title: "Learn infrared design with your team.",
      text: "Take the AIA course or host a Lunch & Learn at your studio.",
      links: [
        { label: "AIA course", href: href.aiaCourse() },
        { label: "Lunch & Learn", href: href.lunchAndLearn() },
      ],
    },
  },
  {
    slug: "installers-electricians",
    name: "Installers & Electricians",
    cardText: "Model documents, wiring, and technical support.",
    title: "Every model document, ready on site.",
    body: "Find the exact installation guide and wiring reference for the model in front of you, then reach a technical person if something does not match.",
    cta: { label: "Get technical support", href: href.contactSupport() },
    testimonial: { quote: "I had the wiring reference open before the panel cover was off.", attribution: "Sample electrician, placeholder company" },
    support: [
      { title: "Exact-model documents", text: "Installation guides, spec sheets and wiring diagrams by model." },
      { title: "Controls compatibility", text: "See which controls work with each heater series before you order." },
      { title: "Technical support with context", text: "Send the model and document with your question so nobody has to ask twice." },
    ],
    quickLinks: [
      { label: "Installation guides", type: "installation-guide" },
      { label: "Wiring diagrams", type: "wiring-diagram" },
      { label: "Specification sheets", type: "spec-sheet" },
      { label: "Warranty document", type: "warranty" },
    ],
    program: {
      eyebrow: "Programs and training",
      title: "Preferred Installer Program.",
      text: "Training, support and referrals for installers, including the Pro Installer course.",
      links: [
        { label: "Preferred Installer Program", href: href.tradePrograms() },
        { label: "Pro Installer course", href: href.continuingEducation() },
      ],
    },
  },
  {
    slug: "smart-home-integrators",
    name: "Smart Home Integrators",
    cardText: "Platforms, interfaces, zones, and wiring.",
    title: "Heat that works with the system you install.",
    body: "Connect electric infrared heating to the platform your client already uses, with clear interface, zone and load references.",
    cta: { label: "Contact sales support", href: href.expert({ audience: "trade", from: "smart-home-integrators" }) },
    testimonial: { quote: "The zone and load references made the heating scope easy to quote.", attribution: "Sample integrator, placeholder company" },
    support: [
      { title: "Platform integration", text: "Control packages for Control4, Crestron, Lutron and Savant projects." },
      { title: "Interface and zones", text: "Plan inputs, zones and loads before the rack is built." },
      { title: "Wiring references", text: "Heater and panel wiring diagrams in one place." },
    ],
    quickLinks: [
      { label: "Wiring diagrams", type: "wiring-diagram" },
      { label: "Specification sheets", type: "spec-sheet" },
      { label: "All integrator documents" },
      { label: "Design guides", type: "design-guide" },
    ],
    program: {
      eyebrow: "Heater and panel wiring",
      title: "Wiring documents for your rack and field.",
      text: "Open the wiring diagrams for heaters and control panels.",
      links: [
        { label: "Wiring diagrams", href: href.library({ audience: "smart-home-integrators", type: "wiring-diagram" }) },
        { label: "Compare controls", href: href.controls() },
      ],
    },
  },
  {
    slug: "builders",
    name: "Builders",
    cardText: "Heating plans, clearances, and coordination.",
    title: "Plan the heat before the ceiling closes.",
    body: "Get mounting, clearance and electrical needs into the schedule early, so heating does not become a change order.",
    cta: { label: "Request a Heating Plan", href: href.freeHeatingPlan() },
    testimonial: { quote: "We framed the recesses once because the plan arrived before drywall.", attribution: "Sample builder, placeholder company" },
    support: [
      { title: "Assisted heating plan", text: "Our team proposes heater positions from your drawings." },
      { title: "Mounting requirements", text: "Clearances, cavity depth and structure notes by mounting option." },
      { title: "Coordination with your team", text: "We work with your electrician and designer on the details." },
    ],
    quickLinks: [
      { label: "Specification sheets", type: "spec-sheet" },
      { label: "BIM, CAD & Revit", type: "bim-cad-revit" },
      { label: "Design guides", type: "design-guide" },
      { label: "All builder documents" },
    ],
    program: {
      eyebrow: "Programs and co-marketing",
      title: "Preferred Builder Program.",
      text: "Planning support and co-marketing for builders who include heating in their homes.",
      links: [
        { label: "Preferred Builder Program", href: href.tradePrograms() },
        { label: "Project gallery", href: href.projects() },
      ],
    },
  },
  {
    slug: "dealers-distributors",
    name: "Dealers & Distributors",
    cardText: "Product range, training, and channel support.",
    title: "Make Infratech easy to recommend.",
    body: "Offer premium electric outdoor heating with a clear range, training for your team and responsive support behind it.",
    cta: { label: "Talk to our channel team", href: href.expert({ audience: "trade", from: "dealers-distributors" }) },
    testimonial: { quote: "Our floor team can explain the range in a few minutes.", attribution: "Sample dealer, placeholder showroom" },
    support: [
      { title: "Clear product range", text: "Series, mounting and controls organized the way customers ask." },
      { title: "Training and programs", text: "Product training and the Preferred Retailer Program." },
      { title: "Responsive support", text: "A channel team for quotes, orders and technical questions." },
    ],
    quickLinks: [
      { label: "Brochures", type: "brochure" },
      { label: "Specification sheets", type: "spec-sheet" },
      { label: "Installation guides", type: "installation-guide" },
      { label: "Warranty document", type: "warranty" },
    ],
    program: {
      eyebrow: "Programs and materials",
      title: "Preferred Retailer Program.",
      text: "Display guidance, training and brochures for retail and distribution partners.",
      links: [
        { label: "Preferred Retailer Program", href: href.tradePrograms() },
        { label: "Brochures", href: href.library({ audience: "dealers-distributors", type: "brochure" }) },
      ],
    },
  },
];

export const getRole = (slug: string) => roles.find((r) => r.slug === slug);
