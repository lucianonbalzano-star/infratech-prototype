import type { ApplicationSlug, HeaterSlug, AutomotiveSlug } from "@/lib/routes";

export type ApplicationGroup = "at-home" | "commercial" | "explore";

export type Application = {
  slug: ApplicationSlug;
  name: string;
  group: ApplicationGroup;
  variant: "home" | "commercial";
  eyebrow: string;
  title: string;
  /** Short line used on hub cards. */
  cardText: string;
  body: string;
  /** Used in "Plan your <space>" and "Options for your <space>". */
  space: string;
  feelsAt: string;
  feelBody: string[];
  scenarios: { title: string; text: string }[];
  carouselTitle: string;
  /** Optional page-specific headlines from the v2 copy review. */
  feelTitle?: string;
  scenariosTitle?: string;
  promoTitle?: string;
  promoText?: string;
  projectsTitle?: string;
  productIds: (HeaterSlug | AutomotiveSlug)[];
};

export const applications: Application[] = [
  {
    slug: "patios",
    name: "Patios",
    group: "at-home",
    variant: "home",
    eyebrow: "For homeowners",
    title: "Consider this your warm welcome.",
    cardText: "Patios, decks, and outdoor rooms at home.",
    body: "Electric infrared heaters bring steady warmth to every seat, mounted along a beam or blended into a covered patio ceiling.",
    space: "patio",
    feelsAt: "at home",
    feelBody: [
      "Infrared heat travels straight to the people and surfaces in its path so warmth arrives within moments, just like stepping into the sun.",
      "Distance from the heater, mounting height, and wind across the patio all shape comfort, and our team can help you plan around each one. The elements give off a soft, visible glow that adds to the evening and shows which zone is on.",
    ],
    scenarios: [
      { title: "A larger outdoor room", text: "Separate seating areas, each with its own zone, so everyone stays comfortable wherever they gather." },
      { title: "An everyday deck or dining area", text: "Heaters placed around the table, the lighting, and the way people move across the deck." },
    ],
    carouselTitle: "Find a profile that fits your patio.",
    feelTitle: "The best seat in the house is outside.",
    scenariosTitle: "Picture it in a setting like yours.",
    promoTitle: "Plan warmth around every seat.",
    promoText: "Sketch your layout and plan heat coverage around your activity zones.",
    projectsTitle: "Warmth in every setting.",
    productIds: ["sl-series", "c-cd-series", "w-wd-series", "motif-collection"],
  },
  {
    slug: "porches",
    name: "Porches",
    group: "at-home",
    variant: "home",
    eyebrow: "For homeowners",
    title: "Your porch, warm from the first chair.",
    cardText: "Covered front and back porches.",
    body: "Infrared heaters tuck into porch ceilings and beams, so the rocking chairs stay comfortable on cool evenings.",
    space: "porch",
    feelsAt: "on a porch",
    feelBody: [
      "Infrared heat warms the people and surfaces in its path rather than the air, so a covered porch feels warm within moments.",
      "Ceiling height, distance and wind all shape comfort, and our team can plan placement around each seat.",
    ],
    scenarios: [
      { title: "A front porch with rocking chairs", text: "Heaters placed over the seating so every chair gets warmth." },
      { title: "A screened back porch", text: "Heat zones aimed at the dining and lounge areas." },
    ],
    carouselTitle: "Find a profile that fits your porch.",
    productIds: ["sl-series", "c-cd-series", "motif-collection", "w-wd-series"],
  },
  {
    slug: "season-rooms",
    name: "Season rooms",
    group: "at-home",
    variant: "home",
    eyebrow: "For homeowners",
    title: "A room you can use all year.",
    cardText: "Sunrooms and three-season rooms.",
    body: "Extend the season in a sunroom or three-season room with infrared heat that warms the seats, not the glass.",
    space: "season room",
    feelsAt: "in a season room",
    feelBody: [
      "Glass rooms lose heat quickly, so infrared heat aimed at the seats keeps people comfortable without overheating the room.",
      "Placement, glazing and airflow all matter, and our team can plan the layout with you.",
    ],
    scenarios: [
      { title: "A sunroom used in winter", text: "Heaters aimed at the seating zones for comfort on cold days." },
      { title: "A three-season room", text: "Heat that carries the room into the cooler months." },
    ],
    carouselTitle: "Find a profile that fits your season room.",
    productIds: ["sl-series", "w-wd-series", "motif-collection", "c-cd-series"],
  },
  {
    slug: "industrial",
    name: "Industrial",
    group: "explore",
    variant: "commercial",
    eyebrow: "Industrial curing",
    title: "Curing solutions for industrial finishing lines.",
    cardText: "Infrared curing for coatings, adhesives and composites.",
    body: "Infrared curing for nearly any coating or composite, from large furniture lines to small paint jobs in spray booths.",
    space: "finishing line",
    feelsAt: "on a finishing line",
    feelBody: [
      "Infratech makes UL 508 listed controls with more than 25 years of control design and production, plus infrared fixtures and heat panels.",
      "We build integrated control systems for whole finishing lines, including conveyor drives, spray booth starters, exhaust fan control and safety interlocks.",
    ],
    scenarios: [
      { title: "Liquid coating and adhesive drying", text: "Medium wave quartz fixtures that cure from the inside out and speed drying." },
      { title: "Powder curing and pre-gel", text: "High-intensity medium wave panels for fast heat transfer." },
    ],
    carouselTitle: "Find a product for your line.",
    productIds: ["mobile-curing-stand", "shop-bay-heater", "detail-bay-panel"],
  },
  {
    slug: "pergolas",
    name: "Pergolas",
    group: "at-home",
    variant: "home",
    eyebrow: "For homeowners",
    title: "Your favorite room has no walls.",
    cardText: "Open-roof and louvered pergolas.",
    body: "Mount heating on the posts and beams you already have, and keep the table comfortable under open sky.",
    space: "pergola",
    feelsAt: "under a pergola",
    feelBody: [
      "Infrared heat warms people and surfaces in its path, not the air, so it still works when the roof is open. You feel it within moments.",
      "Pergolas let wind through. Distance, mounting height and exposure affect comfort, so placement matters more than in an enclosed room. The elements give a soft visible glow after dark.",
    ],
    scenarios: [
      { title: "Open-roof pergola", text: "Aim heaters from the beams toward seats, with exposure to wind in mind." },
      { title: "Louvered pergola with lighting", text: "Plan heaters, louvers and lights together so each has its own space." },
    ],
    carouselTitle: "Find a profile that fits your pergola.",
    productIds: ["sl-series", "c-cd-series", "motif-collection", "w-wd-series"],
  },
  {
    slug: "hotels",
    name: "Hotels",
    group: "commercial",
    variant: "commercial",
    eyebrow: "For hotels",
    title: "Consider this your warm welcome.",
    cardText: "Rooftops, terraces, and pool lounges.",
    body: "Give guests a reason to settle in outside, with premium electric outdoor heating planned around your architecture and operation.",
    space: "hotel space",
    feelsAt: "at a hotel",
    feelBody: [
      "Infrared heat warms guests and surfaces in its path, not the air. Guests feel it within moments of taking a seat.",
      "Distance, mounting height and wind affect comfort, which matters on rooftops and open terraces. The elements give a soft visible glow that suits evening service.",
    ],
    scenarios: [
      { title: "Rooftop bar", text: "Hold warmth at the bar and lounge seating while keeping the view open." },
      { title: "Poolside lounge", text: "Zone heat around cabanas and loungers, with finishes suited to the setting." },
    ],
    carouselTitle: "Find a profile that fits your property.",
    productIds: ["w-wd-series", "motif-collection", "c-cd-series", "sl-series"],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    group: "commercial",
    variant: "commercial",
    eyebrow: "For restaurants",
    title: "Make every outdoor table count.",
    cardText: "Patios and sidewalk dining.",
    body: "Every patio seat stays comfortable on cool evenings, with electric heating your team controls by zone.",
    space: "restaurant patio",
    feelsAt: "at a restaurant",
    feelBody: [
      "Infrared heat warms diners and tables directly, so guests feel it within moments, with no fan moving air across their plates.",
      "Our team helps you plan around table positions, open sides, mounting height, and wind, so every seat stays comfortable. The elements add a soft, visible glow to the evening.",
    ],
    scenarios: [
      { title: "Patio dining", text: "Heat zoned by table group, so staff can warm each section as guests are seated." },
      { title: "Sidewalk terrace", text: "Wall or awning mounting keeps the walkway clear for guests and passersby." },
    ],
    carouselTitle: "Find a heater that fits how you seat guests.",
    feelTitle: "Steady warmth from first course to last.",
    scenariosTitle: "Picture it over your tables.",
    promoTitle: "Plan warmth around every table.",
    promoText: "Sketch your layout and explore where heaters will keep every table comfortable.",
    projectsTitle: "See how other restaurants bring warmth outside.",
    productIds: ["c-cd-series", "w-wd-series", "sl-series", "motif-collection"],
  },
  {
    slug: "stadiums-venues",
    name: "Stadium & venues",
    group: "commercial",
    variant: "commercial",
    eyebrow: "For stadiums & venues",
    title: "Fill every outdoor seat.",
    cardText: "Concourses, suites, and event terraces.",
    body: "Warm the places fans and guests gather, with systems engineered for scale and zone control.",
    space: "venue",
    feelsAt: "at a stadium",
    feelBody: [
      "Infrared heat warms people and surfaces in its path, not the air, which helps in large open structures. The heat is felt within moments.",
      "Mounting heights are often greater and wind can be significant. Distance and exposure affect comfort. The elements give a soft visible glow.",
    ],
    scenarios: [
      { title: "Concourse and suites", text: "Plan zones for circulation, concessions and premium seating." },
      { title: "Outdoor event terrace", text: "Suspend or pole mount heaters to suit changing event layouts." },
    ],
    carouselTitle: "Find a profile that fits your venue.",
    productIds: ["c-cd-series", "w-wd-series", "motif-collection", "sl-series"],
  },
  {
    slug: "country-clubs",
    name: "Country clubs",
    group: "commercial",
    variant: "commercial",
    eyebrow: "For country clubs",
    title: "Make more of every evening outside.",
    cardText: "Clubhouse terraces and practice bays.",
    body: "Help members enjoy the terrace and practice areas longer into the evening with integrated electric heating.",
    space: "club",
    feelsAt: "at a country club",
    feelBody: [
      "Infrared heat warms members and surfaces in its path, not the air. It is felt within moments.",
      "Distance, mounting height and wind affect comfort, especially along open terraces and practice bays. The elements give a soft visible glow.",
    ],
    scenarios: [
      { title: "Clubhouse terrace", text: "Integrate heating with the architecture and the dining layout." },
      { title: "Practice bays", text: "Give each bay its own control so heat follows use." },
    ],
    carouselTitle: "Find a profile that fits your club.",
    productIds: ["w-wd-series", "c-cd-series", "sl-series", "motif-collection"],
  },
  {
    slug: "automotive",
    name: "Automotive",
    group: "explore",
    variant: "home",
    eyebrow: "For shops & garages",
    title: "Steady heat for the work bay.",
    cardText: "Service bays, detailing and home garages.",
    body: "Direct electric infrared heat where the work happens, from a home garage to a busy service bay.",
    space: "shop",
    feelsAt: "in the shop",
    feelBody: [
      "Infrared heat warms people, tools and surfaces in its path, not the air, so an open bay door costs less comfort. You feel it within moments.",
      "Distance, mounting height and drafts affect comfort. The elements give a soft visible glow that shows when a zone is on.",
    ],
    scenarios: [
      { title: "Service bay", text: "Mount overhead to keep heat on the technician and clear of the lift." },
      { title: "Detailing area", text: "Warm surfaces and people along the sides of the vehicle." },
    ],
    carouselTitle: "Find equipment that fits your work bay.",
    productIds: ["shop-bay-heater", "detail-bay-panel", "comfort-garage-heater", "mobile-curing-stand"],
  },
];

export const getApplication = (slug: string) => applications.find((a) => a.slug === slug);
export const applicationsIn = (group: ApplicationGroup) => applications.filter((a) => a.group === group);

/** Placeholder business value figures for the commercial variant. */
export const commercialStats = [
  { value: "24", title: "More seats in service", text: "Outdoor seats kept in service on a cool evening in a sample layout." },
  { value: "60", title: "More evenings outside", text: "Extra evenings per year the outdoor area could stay open in a sample scenario." },
  { value: "0", title: "Heaters to bring out each night", text: "Permanent heating replaces nightly placement of portable units." },
];
