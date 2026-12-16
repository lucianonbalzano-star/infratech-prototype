import { href, type SectionKey, type Mount } from "@/lib/routes";
import { mounting } from "@/content/mounting";

export type NavLink = { label: string; href: string; helper?: string };
export type NavColumn = { title: string; titleHref?: string; links: NavLink[] };
export type NavCard = { title: string; text: string; href: string; image?: string };

export type MegaMenu = {
  key: SectionKey;
  label: string;
  columns: NavColumn[];
  /** Highlighted block shown after the columns. */
  mountingTiles?: { title: string; values: Mount[] };
  /** Highlighted card shown after the columns. */
  card?: NavCard;
  /** Highlighted card that sits inside its own titled column, before the others. */
  leadCard?: { title: string; card: NavCard };
  footerLink?: NavLink;
};

export const megaMenus: MegaMenu[] = [
  {
    key: "products",
    label: "Products",
    columns: [
      {
        title: "Products",
        links: [
          { label: "Heaters", href: href.heaters() },
          { label: "Controls", href: href.controls() },
          { label: "Mounting options", href: href.mountingOptions() },
          { label: "Accessories", href: href.accessories() },
          { label: "Automotive", href: href.automotive() },
        ],
      },
    ],
    mountingTiles: { title: "Mounting options", values: mounting.map((m) => m.value) },
  },
  {
    key: "applications",
    label: "Applications",
    columns: [
      {
        title: "At home",
        titleHref: href.applications("at-home"),
        links: [
          { label: "Residential", href: href.application("residential") },
          { label: "Pergolas", href: href.application("pergolas") },
        ],
      },
      {
        title: "Commercial spaces",
        titleHref: href.applications("commercial"),
        links: [
          { label: "Hotels", href: href.application("hotels") },
          { label: "Restaurants", href: href.application("restaurants") },
          { label: "Stadium & Venues", href: href.application("stadiums-venues") },
          { label: "Country Clubs", href: href.application("country-clubs") },
        ],
      },
      {
        title: "Workspaces",
        titleHref: href.applications("workspaces"),
        links: [{ label: "Automotive", href: href.application("automotive") }],
      },
    ],
    card: {
      title: "Inspiration",
      text: "Explore real-world projects featuring Infratech heaters.",
      href: href.projects(),
      image: "Image: heated patio project at dusk",
    },
  },
  {
    key: "planning",
    label: "Planning",
    leadCard: {
      title: "Design your space",
      card: { title: "Design Assist", text: "Plan heat coverage around the activity zones in your layout", href: href.designAssist() },
    },
    columns: [
      {
        title: "Start now",
        links: [
          { label: "Complimentary heating plan", href: href.freeHeatingPlan(), helper: "Have our team plan it for you" },
          { label: "Commercial ROI Review", href: href.roiReview(), helper: "Review the investment for a commercial space" },
        ],
      },
    ],
  },
  {
    key: "professionals",
    label: "Professionals",
    columns: [
      {
        title: "By role",
        links: [
          { label: "Designers", href: href.role("designers") },
          { label: "Installers & Electricians", href: href.role("installers-electricians") },
          { label: "Smart Home Integrators", href: href.role("smart-home-integrators") },
          { label: "Builders", href: href.role("builders") },
          { label: "Dealers & Distributors", href: href.role("dealers-distributors") },
        ],
      },
      {
        title: "Technical guidance",
        links: [
          { label: "Product Performance", href: href.productPerformance() },
          { label: "Submittal Builder", href: href.submittalBuilder() },
        ],
      },
      {
        title: "Education & partnerships",
        links: [
          { label: "Continuing Education", href: href.continuingEducation() },
          { label: "Trade Programs", href: href.tradePrograms() },
          { label: "AIA course", href: href.aiaCourse() },
          { label: "Lunch & Learn", href: href.lunchAndLearn() },
        ],
      },
    ],
    card: {
      title: "Technical Library",
      text: "Access CAD, BIM, Revit, and technical resources for your next project.",
      href: href.library(),
    },
    footerLink: { label: "Professionals overview", href: href.professionals() },
  },
  {
    key: "resources",
    label: "Resources",
    columns: [
      {
        title: "Technical",
        links: [
          { label: "Technical Library", href: href.library() },
          { label: "BIM, CAD & Revit", href: href.library({ type: "bim-cad-revit" }) },
        ],
      },
      {
        title: "Ideas & examples",
        links: [
          { label: "Project gallery", href: href.projects() },
          { label: "Content Hub", href: href.stories() },
          { label: "Videos", href: href.videos() },
        ],
      },
      {
        title: "Get support",
        links: [
          { label: "Common questions", href: href.faq() },
          { label: "Warranty & registration", href: href.register() },
          { label: "Contact support", href: href.contactSupport() },
          { label: "Support & Warranty", href: href.support() },
        ],
      },
      {
        title: "About us",
        links: [
          { label: "About Infratech", href: href.about() },
          { label: "Our factory", href: href.ourFactory() },
          { label: "Careers", href: href.about("careers") },
        ],
      },
    ],
  },
];

export const headerCta: NavLink = { label: "Talk to a heating expert", href: href.expert() };

export const footer = {
  line: "Heating systems, controls, and support from one Infratech team.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Heaters", href: href.heaters() },
        { label: "Controls", href: href.controls() },
        { label: "Mounting options", href: href.mountingOptions() },
        { label: "Accessories", href: href.accessories() },
        { label: "Automotive", href: href.automotive() },
        { label: "Applications", href: href.applications() },
        { label: "Design Assist", href: href.designAssist() },
        { label: "For professionals", href: href.professionals() },
        { label: "Dealers & partners", href: href.role("dealers-distributors") },
        { label: "Talk to a heating expert", href: href.expert() },
      ],
    },
    {
      title: "About us",
      links: [
        { label: "About Infratech", href: href.about() },
        { label: "Our factory", href: href.ourFactory() },
        { label: "Careers", href: href.about("careers") },
      ],
    },
    {
      title: "Resources & Support",
      links: [
        { label: "Content Hub", href: href.stories() },
        { label: "Complimentary heating plan", href: href.freeHeatingPlan() },
        { label: "Technical library", href: href.library() },
        { label: "Videos", href: href.videos() },
        { label: "FAQs", href: href.faq() },
        { label: "Technical support & contact", href: href.contactSupport() },
        { label: "Warranty & registration", href: href.register() },
        { label: "Support & warranty", href: href.support() },
      ],
    },
  ] satisfies NavColumn[],
  legal: [
    { label: "Privacy", href: href.legal("privacy") },
    { label: "Terms", href: href.legal("terms") },
  ],
};
