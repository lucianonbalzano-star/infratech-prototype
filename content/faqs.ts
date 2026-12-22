/** FAQ copy, grouped by page and category. Draft answers, to be verified before launch. */
import type { ApplicationSlug, RoleSlug } from "@/lib/routes";
import type { Faq } from "@/lib/types";

const q = (question: string, answer: string): Faq => ({ q: question, a: answer });

const electrician = q("Do I need an electrician?", "Yes. A licensed electrician should confirm power capacity, circuits and controls, and complete the installation.");
const howMany = q("How many heaters will I need?", "It depends on the seating area, mounting height and exposure to wind. A complimentary heating plan proposes a count and positions for your layout.");

const commercial = (venue: string): Faq[] => [
  q("Can we control areas separately?", `Yes. Zoned controls let your team heat only the parts of the ${venue} that are in use.`),
  q("Will it hold up to daily use?", "Heaters are built for outdoor service. Near the coast, add Marine UpGrade to any mount."),
  q("What does the installation involve?", "Mounting, circuits and controls are planned with your electrician and, where needed, your architect. Timing depends on the site."),
  q("How do we review the investment?", "Request a Commercial ROI Review. Our commercial team goes through your operation with you; estimates are not shown online."),
];

export const applicationFaqs: Record<ApplicationSlug, Faq[]> = {
  patios: [
    howMany,
    electrician,
    q("How much will a system cost?", "Cost depends on heater count, mounting, controls and electrical work. We can outline the equipment after a heating plan."),
    q("Where do I buy Infratech?", "Infratech is sold through dealers and distributors. Talk to a heating expert and we will point you to one near you."),
    q("Does it work on a windy patio?", "Wind affects comfort. Placement, mounting height and screens can help, and we account for exposure in a plan."),
  ],
  porches: [
    howMany,
    electrician,
    q("How much will a system cost?", "Cost depends on heater count, mounting, controls and electrical work. We can outline the equipment after a heating plan."),
    q("Where do I buy Infratech?", "Infratech is sold through dealers and distributors. Talk to a heating expert and we will point you to one near you."),
    q("Does it work on a windy patio?", "Wind affects comfort. Placement, mounting height and screens can help, and we account for exposure in a plan."),
  ],
  "season-rooms": [
    howMany,
    electrician,
    q("How much will a system cost?", "Cost depends on heater count, mounting, controls and electrical work. We can outline the equipment after a heating plan."),
    q("Where do I buy Infratech?", "Infratech is sold through dealers and distributors. Talk to a heating expert and we will point you to one near you."),
    q("Does it work on a windy patio?", "Wind affects comfort. Placement, mounting height and screens can help, and we account for exposure in a plan."),
  ],
  industrial: [
    q("Can Infratech design a whole finishing line?", "Yes. We build integrated control systems for whole finishing or process lines and work one-on-one with your team."),
    q("Do you offer custom controls?", "Yes. Standard and custom designs are available, from simple contactor panels to large SCR controls."),
  ],
  pergolas: [
    howMany,
    q("Can heaters mount to a pergola beam?", "Often, yes. The beam size, material and clearances need to be checked for the chosen model."),
    electrician,
    q("What happens when the louvers are closed?", "Check clearances with the louvers in every position. Your installer confirms them against the installation guide."),
  ],
  hotels: [...commercial("property"), q("Can heating match our architecture?", "Fascias, colors and recessed mounting help the system sit within the design.")],
  restaurants: [...commercial("patio"), q("Does it affect the dining experience?", "There is no flame or fan. The elements give a soft visible glow.")],
  "stadiums-venues": [...commercial("venue"), q("Can it handle high mounting positions?", "Capacity and mounting height are planned together. Our team reviews your drawings.")],
  "country-clubs": [...commercial("club"), q("Can members adjust the heat?", "You decide. Controls can sit with members or with staff.")],
  automotive: [
    q("Is infrared a good fit for a drafty shop?", "Infrared warms people and surfaces in its path rather than the air, which helps where doors open often."),
    q("Can it be used near paint or fumes?", "Follow your coating supplier, local code and the installation guide. Heaters are not for hazardous locations unless stated."),
    electrician,
    q("Can I heat one bay at a time?", "Yes. Give each bay its own control."),
  ],
};

export const designAssistFaqs: Faq[] = [
  q("Do I need exact measurements?", "No. Approximate dimensions and mounting height are enough to start."),
  q("Can I get help instead?", "Yes. Request a complimentary heating plan and our team will plan it for you."),
  q("Is a layout a final installation design?", "No. Your electrician and installer confirm clearances, loads and wiring before installation."),
];

export const roleFaqs: Record<RoleSlug, Faq[]> = {
  designers: [
    q("Do I need to register to download BIM, CAD or Revit files?", "No. Model files, 3-part specifications and spec sheets download freely from the Technical Library."),
    q("Which file formats are available?", "BIM (IFC), CAD (DWG), Revit (RFA) and 3-part specifications (DOCX), listed by series."),
    q("Can I mount a heater flush in a sloped ceiling?", "No. Flush Mount needs a flat ceiling. Use Ceiling Mount or Drop Pole Mount on sloped or vaulted ceilings."),
    q("How do I prepare a submittal?", "Use the Submittal Builder to combine specs, drawings and model files into one package."),
    q("Is continuing education available?", "Yes. See the AIA course and in-person and virtual Lunch & Learns."),
  ],
  "installers-electricians": [
    q("Where is the wiring diagram for a model?", "Search the Technical Library by model or series."),
    q("Which controls work with this heater?", "Each product page lists compatible controls."),
    q("How do I get replacement parts?", "Send a support request with the model and choose replacement parts."),
    q("Is there installer training?", "Yes. The Pro Installer course sits within Continuing Education."),
    q("Is continuing education available?", "Yes. See Continuing Education for courses and in-person and virtual Lunch & Learns."),
  ],
  "smart-home-integrators": [
    q("Which platforms are supported?", "Control packages are offered for Control4, Crestron, Lutron, and Savant projects."),
    q("What signal does the panel accept?", "Interface options vary by package. Check the comparison table and wiring diagram."),
    q("Can one panel handle several zones?", "Yes, within the panel rating. Confirm loads per zone."),
    q("Who supports commissioning?", "Our technical team can help with the references and questions."),
    q("Is continuing education available?", "Yes. See Continuing Education for courses and in-person and virtual Lunch & Learns."),
  ],
  builders: [
    q("When should heating enter the schedule?", "Before framing and electrical rough-in, especially for recessed mounting."),
    q("Can you plan the layout for us?", "Yes. Request a complimentary heating plan and share your drawings."),
    q("What clearances are required?", "Clearances depend on the model and mount. The installation guide is the reference."),
    q("Is there a builder program?", "Yes. The Preferred Builder Program includes planning support and co-marketing."),
    q("Is continuing education available?", "Yes. See Continuing Education for courses and in-person and virtual Lunch & Learns."),
  ],
  "dealers-distributors": [
    q("How do we become a dealer?", "Send a partnership inquiry and our channel team will follow up."),
    q("Is product training offered?", "Yes, for sales and technical staff."),
    q("Are showroom materials available?", "Brochures are in the Technical Library. Ask about displays."),
    q("Who handles technical questions?", "Our support team, with the model and document context."),
    q("Is continuing education available?", "Yes. See Continuing Education for courses and in-person and virtual Lunch & Learns."),
  ],
};

export const supportFaqCategories = [
  { value: "choosing", label: "Choosing a heater" },
  { value: "installation", label: "Installation" },
  { value: "controls", label: "Controls" },
  { value: "warranty", label: "Warranty & service" },
  { value: "buying", label: "Buying" },
] as const;
export type SupportFaqCategory = (typeof supportFaqCategories)[number]["value"];

export const supportFaqs: Record<SupportFaqCategory, Faq[]> = {
  choosing: [
    howMany,
    q("Single or dual element?", "Dual element models offer more output and, with the right control, more than one heat level."),
    q("Which heater suits a recessed ceiling?", "W/WD-Series supports flush mounting."),
    q("What should I choose near the ocean?", "Add Marine UpGrade, with 316 stainless steel, to any mount."),
  ],
  installation: [
    electrician,
    q("How high should a heater be mounted?", "Follow the installation guide for the model. The heat coverage diagram on each series page shows a sample height."),
    q("Can I install indoors?", "Check the installation guide for approved locations and clearances."),
  ],
  controls: [
    q("Can heating connect to my smart home?", "Yes, with a compatible control package."),
    q("Do I need a control at all?", "Every installation needs a way to switch the heater. Controls add levels, zones and timing."),
    q("Can one control run several heaters?", "Within its rating, yes. Your electrician confirms the load."),
  ],
  warranty: [
    q("What is the warranty period?", "The prototype shows a 3-year warranty (illustrative). Read the warranty document for terms."),
    q("How do I register?", "Use the warranty and registration form."),
    q("How do I order replacement parts?", "Send a support request with your model and choose replacement parts."),
  ],
  buying: [
    q("Where do I buy Infratech?", "Through dealers and distributors. Talk to a heating expert for a referral."),
    q("Can I get a plan before buying?", "Yes. A complimentary heating plan is a good first step."),
    q("Do you quote commercial projects?", "Yes. Talk to our commercial team."),
  ],
};
