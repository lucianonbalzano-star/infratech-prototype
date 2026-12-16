/**
 * Route registry. Every nav, footer, breadcrumb and in-page link is built from this file.
 * Keep it free of imports: scripts/check-links.mjs loads it directly with Node.
 */

export const heaterSlugs = [
  "sl-series",
  "c-cd-series",
  "w-wd-series",
  "motif-collection",
  "comfort-garage-heater",
] as const;
export type HeaterSlug = (typeof heaterSlugs)[number];

export const controlSlugs = [
  "universal-control-packages",
  "home-management-systems",
  "solid-state-control-packages",
  "value-controls",
  "enhanced-timer-package",
  "simple-on-off-switches",
  "duplex-stack-switches",
  "inf-input-regulators",
  "custom-controls",
] as const;
export type ControlSlug = (typeof controlSlugs)[number];

export const accessorySlugs = ["motif-fascias", "mounting-hardware", "marine-upgrade"] as const;
export type AccessorySlug = (typeof accessorySlugs)[number];

export const automotiveSlugs = ["mobile-curing-stand", "shop-bay-heater", "detail-bay-panel"] as const;
export type AutomotiveSlug = (typeof automotiveSlugs)[number];

export const applicationSlugs = [
  "residential",
  "pergolas",
  "hotels",
  "restaurants",
  "stadiums-venues",
  "country-clubs",
  "automotive",
] as const;
export type ApplicationSlug = (typeof applicationSlugs)[number];

export const projectSlugs = [
  "courtyard-dining-room",
  "garden-reading-terrace",
  "rooftop-breakfast-patio",
  "louvered-pergola-lounge",
  "harbor-sidewalk-terrace",
  "vineyard-dining-patio",
  "ridgeline-event-concourse",
  "fairway-clubhouse-terrace",
  "northside-detail-shop",
  "hillside-dining-terrace",
] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export const roleSlugs = [
  "designers",
  "installers-electricians",
  "smart-home-integrators",
  "builders",
  "dealers-distributors",
] as const;
export type RoleSlug = (typeof roleSlugs)[number];

export const storySlugs = [
  "dinner-outside-on-a-cool-night",
  "a-pergola-that-works-after-dark",
  "designing-heat-into-the-ceiling-plan",
  "a-restaurant-patio-that-stays-full",
  "how-to-choose-a-mounting-option",
  "planning-electrical-for-outdoor-heating",
] as const;
export type StorySlug = (typeof storySlugs)[number];

export const authorSlugs = ["sofia-reyes", "mark-ellis", "jenna-park"] as const;
export type AuthorSlug = (typeof authorSlugs)[number];

export const legalSlugs = ["privacy", "terms"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

export const mountValues = [
  "under-ceiling",
  "recessed-ceiling",
  "wall",
  "high-ceiling",
  "pole",
] as const;
export type Mount = (typeof mountValues)[number];

export const docTypeValues = [
  "installation-guide",
  "spec-sheet",
  "bim",
  "cad",
  "revit",
  "wiring-diagram",
  "brochure",
  "design-guide",
  "warranty",
  "three-part-spec",
  "marketing-assets",
] as const;
export type DocType = (typeof docTypeValues)[number];
/** URL-only alias that selects BIM, CAD and Revit together. */
export const BIM_CAD_REVIT = "bim-cad-revit";
export type DocTypeParam = DocType | typeof BIM_CAD_REVIT;

export const audienceValues = ["homeowner", "commercial", "trade"] as const;
export type ContactAudience = (typeof audienceValues)[number];

export type SectionKey = "products" | "applications" | "planning" | "professionals" | "resources";

/** Menu groups that have no page of their own. Breadcrumbs render them as plain text. */
export const menuGroups = ["Products", "Planning", "Resources"] as const;
type MenuGroup = (typeof menuGroups)[number];

export type SitemapGroup =
  | "Home"
  | "Products"
  | "Applications"
  | "Planning"
  | "Professionals"
  | "Resources"
  | "Global";

export type RouteDef = {
  path: string;
  title: string;
  template: string;
  group: SitemapGroup;
  section?: SectionKey;
  /** A parent route path, or a menu group name. Omit for direct children of Home. */
  parent?: string | MenuGroup;
  /** Element ids that other pages deep link to. */
  anchors?: string[];
};

const titles = {
  heaters: {
    "sl-series": "SL-Series",
    "c-cd-series": "C/CD-Series",
    "w-wd-series": "W/WD-Series",
    "motif-collection": "Motif Collection",
    "comfort-garage-heater": "Comfort Garage Heater",
  } satisfies Record<HeaterSlug, string>,
  controls: {
    "universal-control-packages": "Universal Control Packages",
    "home-management-systems": "Home Management Systems",
    "solid-state-control-packages": "Solid State Control Packages",
    "value-controls": "Value Controls",
    "enhanced-timer-package": "Enhanced Timer Package",
    "simple-on-off-switches": "Simple On/Off Switches",
    "duplex-stack-switches": "Duplex/Stack Switches",
    "inf-input-regulators": "INF Input Regulators",
    "custom-controls": "Custom Controls",
  } satisfies Record<ControlSlug, string>,
  mounting: {
    "under-ceiling": "Ceiling Mount",
    "recessed-ceiling": "Flush Mount",
    wall: "Wall Mount",
    "high-ceiling": "Drop Pole Mount",
    pole: "Pole Mount",
  } satisfies Record<Mount, string>,
  accessories: {
    "motif-fascias": "Motif fascias",
    "mounting-hardware": "Mounting hardware",
    "marine-upgrade": "Marine UpGrade",
  } satisfies Record<AccessorySlug, string>,
  automotive: {
    "mobile-curing-stand": "Mobile Curing Stand",
    "shop-bay-heater": "Shop Bay Heater",
    "detail-bay-panel": "Detail Bay Panel",
  } satisfies Record<AutomotiveSlug, string>,
  applications: {
    residential: "Residential",
    pergolas: "Pergolas",
    hotels: "Hotels",
    restaurants: "Restaurants",
    "stadiums-venues": "Stadium & venues",
    "country-clubs": "Country clubs",
    automotive: "Automotive",
  } satisfies Record<ApplicationSlug, string>,
  projects: {
    "courtyard-dining-room": "Courtyard dining room",
    "garden-reading-terrace": "Garden reading terrace",
    "rooftop-breakfast-patio": "Rooftop breakfast patio",
    "louvered-pergola-lounge": "Louvered pergola lounge",
    "harbor-sidewalk-terrace": "Harbor sidewalk terrace",
    "vineyard-dining-patio": "Vineyard dining patio",
    "ridgeline-event-concourse": "Ridgeline event concourse",
    "fairway-clubhouse-terrace": "Fairway clubhouse terrace",
    "northside-detail-shop": "Northside detail shop",
    "hillside-dining-terrace": "Hillside dining terrace",
  } satisfies Record<ProjectSlug, string>,
  roles: {
    designers: "Designers",
    "installers-electricians": "Installers & Electricians",
    "smart-home-integrators": "Smart Home Integrators",
    builders: "Builders",
    "dealers-distributors": "Dealers & Distributors",
  } satisfies Record<RoleSlug, string>,
  stories: {
    "dinner-outside-on-a-cool-night": "Dinner outside, even on cool nights",
    "a-pergola-that-works-after-dark": "A pergola that works after dark",
    "designing-heat-into-the-ceiling-plan": "Designing heat into the ceiling plan",
    "a-restaurant-patio-that-stays-full": "A restaurant patio that stays full",
    "how-to-choose-a-mounting-option": "Choosing the right mounting option",
    "planning-electrical-for-outdoor-heating": "Planning electrical for outdoor heating",
  } satisfies Record<StorySlug, string>,
  authors: {
    "sofia-reyes": "Sofia Reyes",
    "mark-ellis": "Mark Ellis",
    "jenna-park": "Jenna Park",
  } satisfies Record<AuthorSlug, string>,
  legal: { privacy: "Privacy", terms: "Terms" } satisfies Record<LegalSlug, string>,
};
export const routeTitles = titles;

function family<S extends string>(
  slugs: readonly S[],
  names: Record<S, string>,
  base: string,
  def: Omit<RouteDef, "path" | "title">,
): RouteDef[] {
  return slugs.map((slug) => ({ ...def, path: `${base}/${slug}`, title: names[slug] }));
}

export const routes: RouteDef[] = [
  { path: "/", title: "Home", template: "Home", group: "Home" },

  { path: "/products/heaters", title: "Heaters", template: "ProductListing", group: "Products", section: "products", parent: "Products" },
  ...family(heaterSlugs, titles.heaters, "/products/heaters", { template: "ProductDetail", group: "Products", section: "products", parent: "/products/heaters" }),
  { path: "/products/controls", title: "Controls", template: "ProductListing", group: "Products", section: "products", parent: "Products" },
  ...family(controlSlugs, titles.controls, "/products/controls", { template: "ProductDetail (controls)", group: "Products", section: "products", parent: "/products/controls" }),
  { path: "/products/mounting-options", title: "Mounting options", template: "MountingListing", group: "Products", section: "products", parent: "Products" },
  ...family(mountValues, titles.mounting, "/products/mounting-options", { template: "MiniDetail (mounting)", group: "Products", section: "products", parent: "/products/mounting-options" }),
  { path: "/products/accessories", title: "Accessories", template: "AccessoriesListing", group: "Products", section: "products", parent: "Products" },
  ...family(accessorySlugs, titles.accessories, "/products/accessories", { template: "MiniDetail (accessory)", group: "Products", section: "products", parent: "/products/accessories" }),
  { path: "/products/automotive", title: "Automotive", template: "ProductListing", group: "Products", section: "products", parent: "Products" },
  ...family(automotiveSlugs, titles.automotive, "/products/automotive", { template: "ProductDetail (automotive)", group: "Products", section: "products", parent: "/products/automotive" }),

  { path: "/applications", title: "Applications", template: "ApplicationsHub", group: "Applications", section: "applications", anchors: ["at-home", "commercial", "workspaces"] },
  ...family(applicationSlugs, titles.applications, "/applications", { template: "ApplicationLanding", group: "Applications", section: "applications", parent: "/applications" }),

  { path: "/projects", title: "Project gallery", template: "ProjectGallery", group: "Applications", section: "resources", parent: "Resources" },
  ...family(projectSlugs, titles.projects, "/projects", { template: "ProjectDetail", group: "Applications", section: "resources", parent: "/projects" }),

  { path: "/planning/design-assist", title: "Design Assist", template: "DesignAssist", group: "Planning", section: "planning", parent: "Planning" },
  { path: "/planning/free-heating-plan", title: "Complimentary Heating Plan", template: "FormPage", group: "Planning", section: "planning", parent: "Planning" },
  { path: "/planning/commercial-roi-review", title: "Commercial ROI Review", template: "FormPage", group: "Planning", section: "planning", parent: "Planning" },

  { path: "/professionals", title: "Professionals", template: "ProfessionalsHub", group: "Professionals", section: "professionals" },
  ...family(roleSlugs, titles.roles, "/professionals", { template: "RolePage", group: "Professionals", section: "professionals", parent: "/professionals" }),
  { path: "/professionals/product-performance", title: "Product Performance", template: "ContentPage", group: "Professionals", section: "professionals", parent: "/professionals" },
  { path: "/professionals/continuing-education", title: "Continuing Education", template: "ContentPage", group: "Professionals", section: "professionals", parent: "/professionals" },
  { path: "/professionals/aia-course", title: "AIA course", template: "ContentPage", group: "Professionals", section: "professionals", parent: "/professionals" },
  { path: "/professionals/lunch-and-learn", title: "Lunch & Learn", template: "ContentPage + form", group: "Professionals", section: "professionals", parent: "/professionals" },
  { path: "/professionals/trade-programs", title: "Trade Programs", template: "ContentPage + form", group: "Professionals", section: "professionals", parent: "/professionals" },
  { path: "/professionals/submittal-builder", title: "Submittal Builder", template: "SubmittalBuilder", group: "Professionals", section: "professionals", parent: "/professionals" },

  { path: "/resources/technical-library", title: "Technical Library", template: "TechnicalLibrary", group: "Resources", section: "resources", parent: "Resources" },
  { path: "/resources/stories", title: "Content Hub", template: "StoriesListing", group: "Resources", section: "resources", parent: "Resources" },
  ...family(storySlugs, titles.stories, "/resources/stories", { template: "Article", group: "Resources", section: "resources", parent: "/resources/stories" }),
  ...family(authorSlugs, titles.authors, "/resources/stories/authors", { template: "AuthorPage", group: "Resources", section: "resources", parent: "/resources/stories" }),
  { path: "/resources/videos", title: "Videos", template: "VideosPage", group: "Resources", section: "resources", parent: "Resources" },

  { path: "/support", title: "Support & Warranty", template: "ContentPage", group: "Resources", section: "resources", parent: "Resources" },
  { path: "/support/faq", title: "Common questions", template: "FAQPage", group: "Resources", section: "resources", parent: "/support" },
  { path: "/support/register", title: "Warranty & registration", template: "FormPage", group: "Resources", section: "resources", parent: "/support" },
  { path: "/support/contact", title: "Contact support", template: "FormPage", group: "Resources", section: "resources", parent: "/support" },

  { path: "/contact/expert", title: "Talk to a heating expert", template: "FormPage", group: "Global" },
  { path: "/about", title: "About Infratech", template: "ContentPage", group: "Global", anchors: ["careers"] },
  { path: "/about/our-factory", title: "Our factory", template: "Factory", group: "Global", parent: "/about", anchors: ["factory-video"] },
  { path: "/search", title: "Search", template: "SearchResults", group: "Global" },
  ...family(legalSlugs, titles.legal, "/legal", { template: "ContentPage", group: "Global" }),
  { path: "/_sitemap", title: "Pages", template: "Dev index", group: "Global" },
];

export const getRoute = (path: string): RouteDef | undefined => routes.find((r) => r.path === path);

export type Crumb = { label: string; href?: string };

export function breadcrumbsFor(path: string): Crumb[] {
  const trail: Crumb[] = [];
  let current = getRoute(path);
  while (current) {
    trail.unshift({ label: current.title, href: current.path });
    const parent: string | undefined = current.parent;
    if (parent && !parent.startsWith("/")) trail.unshift({ label: parent });
    // A page nested under another page may still sit inside a menu group.
    current = parent?.startsWith("/") ? getRoute(parent) : undefined;
  }
  if (path !== "/") trail.unshift({ label: "Home", href: "/" });
  return trail;
}

export function sectionForPath(path: string): SectionKey | undefined {
  return getRoute(path)?.section;
}

// ---------------------------------------------------------------------------
// Href builders (deep link contract, brief section 7)
// ---------------------------------------------------------------------------

type Query = Record<string, string | number | string[] | undefined>;

export function withQuery(path: string, query: Query, hash?: string): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue;
    const joined = Array.isArray(value) ? value.map(encodeURIComponent).join(",") : encodeURIComponent(String(value));
    if (joined) parts.push(`${key}=${joined}`);
  }
  return `${path}${parts.length ? `?${parts.join("&")}` : ""}${hash ? `#${hash}` : ""}`;
}

export const href = {
  home: () => "/",
  heaters: (q: { mount?: Mount | Mount[]; elements?: "single" | "dual"; watts?: number } = {}) =>
    withQuery("/products/heaters", q),
  controls: () => "/products/controls",
  automotive: () => "/products/automotive",
  mountingOptions: () => "/products/mounting-options",
  mountingOption: (mount: Mount) => `/products/mounting-options/${mount}`,
  accessories: () => "/products/accessories",
  accessory: (slug: AccessorySlug) => `/products/accessories/${slug}`,
  heater: (slug: HeaterSlug) => `/products/heaters/${slug}`,
  control: (slug: ControlSlug) => `/products/controls/${slug}`,
  automotiveProduct: (slug: AutomotiveSlug) => `/products/automotive/${slug}`,
  applications: (anchor?: "at-home" | "commercial" | "workspaces") =>
    withQuery("/applications", {}, anchor),
  application: (slug: ApplicationSlug) => `/applications/${slug}`,
  projects: (q: { application?: ApplicationSlug; product?: string } = {}) => withQuery("/projects", q),
  project: (slug: ProjectSlug) => `/projects/${slug}`,
  designAssist: (q: { series?: string; watts?: number } = {}) => withQuery("/planning/design-assist", q),
  freeHeatingPlan: (q: { series?: string } = {}) => withQuery("/planning/free-heating-plan", q),
  roiReview: () => "/planning/commercial-roi-review",
  professionals: () => "/professionals",
  role: (slug: RoleSlug) => `/professionals/${slug}`,
  productPerformance: () => "/professionals/product-performance",
  continuingEducation: () => "/professionals/continuing-education",
  aiaCourse: () => "/professionals/aia-course",
  lunchAndLearn: () => "/professionals/lunch-and-learn",
  tradePrograms: () => "/professionals/trade-programs",
  submittalBuilder: (q: { series?: string } = {}) => withQuery("/professionals/submittal-builder", q),
  library: (q: { product?: string; type?: DocTypeParam; audience?: RoleSlug; q?: string } = {}) =>
    withQuery("/resources/technical-library", q),
  stories: () => "/resources/stories",
  story: (slug: StorySlug) => `/resources/stories/${slug}`,
  author: (slug: AuthorSlug) => `/resources/stories/authors/${slug}`,
  videos: (q: { audience?: "pro" | "homeowner" } = {}) => withQuery("/resources/videos", q),
  support: () => "/support",
  faq: () => "/support/faq",
  register: () => "/support/register",
  contactSupport: (q: { product?: string; doc?: string } = {}) => withQuery("/support/contact", q),
  expert: (q: { product?: string; audience?: ContactAudience; from?: string } = {}) =>
    withQuery("/contact/expert", q),
  about: (anchor?: "careers") => withQuery("/about", {}, anchor),
  ourFactory: (anchor?: "factory-video") => withQuery("/about/our-factory", {}, anchor),
  search: (q?: string) => withQuery("/search", { q }),
  legal: (page: LegalSlug) => `/legal/${page}`,
  sitemap: () => "/_sitemap",
};
