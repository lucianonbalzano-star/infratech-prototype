import type { ApplicationSlug, HeaterSlug, AutomotiveSlug } from "@/lib/routes";

export type ApplicationGroup = "at-home" | "commercial" | "workspaces";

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
  productIds: (HeaterSlug | AutomotiveSlug)[];
};

export const applications: Application[] = [
  {
    slug: "residential",
    name: "Residential",
    group: "at-home",
    variant: "home",
    eyebrow: "For homeowners",
    title: "The best seat in the house is outside.",
    cardText: "Patios, decks and outdoor rooms at home.",
    body: "Stay at the patio table after dinner. Electric infrared heaters direct warmth toward your seats and can sit along a beam or fit into the ceiling of a covered patio.",
    space: "patio",
    feelsAt: "at home",
    feelBody: [
      "Infrared heat warms people and surfaces in its path, not the air. You feel it within moments of switching on, much like stepping into sun.",
      "Your distance from the heater, its mounting height and any wind across the patio all affect comfort. The elements give a soft visible glow, so you can see which zone is running.",
    ],
    scenarios: [
      { title: "A larger outdoor room", text: "Plan distinct seating areas and how the family will control each zone." },
      { title: "An everyday deck or dining area", text: "Coordinate heaters with the table, lighting and routes through the space." },
    ],
    carouselTitle: "Find a profile that fits your patio.",
    productIds: ["sl-series", "c-cd-series", "w-wd-series", "motif-collection"],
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
    cardText: "Rooftops, terraces and pool lounges.",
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
    body: "Keep patio seats in service on cool evenings with electric outdoor heating your team can run by zone.",
    space: "restaurant patio",
    feelsAt: "at a restaurant",
    feelBody: [
      "Infrared heat warms diners and tables in its path, not the air. Guests feel it within moments, without a fan moving air across their plates.",
      "Distance, mounting height and wind affect comfort. Plan around table positions and open sides. The elements give a soft visible glow.",
    ],
    scenarios: [
      { title: "Patio dining", text: "Zone heat by table group so staff can follow the way guests are seated." },
      { title: "Sidewalk terrace", text: "Plan wall or awning mounting that keeps the walkway clear." },
    ],
    carouselTitle: "Find a profile that fits your dining area.",
    productIds: ["c-cd-series", "w-wd-series", "sl-series", "motif-collection"],
  },
  {
    slug: "stadiums-venues",
    name: "Stadium & Venues",
    group: "commercial",
    variant: "commercial",
    eyebrow: "For stadiums & venues",
    title: "Fill every outdoor seat.",
    cardText: "Concourses, suites and event terraces.",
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
    name: "Country Clubs",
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
    group: "workspaces",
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
  { value: "24", title: "More covered seats", text: "Outdoor seats kept in service on a cool evening in a sample layout." },
  { value: "60", title: "More service nights", text: "Extra evenings per year the outdoor area could stay open in a sample scenario." },
  { value: "1 day", title: "Faster setup", text: "Permanent heating replaces nightly placement of portable units." },
];
