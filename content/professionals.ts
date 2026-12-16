/** Figures, courses and program benefits are placeholders to be verified before launch. */
export const performanceFigures = [
  { value: "6,000W", label: "Highest single heater capacity, enough to heat about an 11 × 11 ft area" },
  { value: "50+", label: "Years of heating engineering" },
  { value: "3-year", label: "Warranty on heaters and controls" },
];

export const certifications = [
  { mark: "UL", text: "Listing for the United States." },
  { mark: "CUL", text: "Listing for Canada." },
  { mark: "CE", text: "Conformity marking for Europe." },
];

export const courses = [
  { title: "Designing with electric infrared heating", audience: "Architects and designers", credit: "1 AIA LU/HSW" },
  { title: "Pro Installer course", audience: "Installers and electricians", credit: "2 training hours" },
  { title: "Controls and zoning basics", audience: "Integrators and builders", credit: "1 training hour" },
];

export const programs = [
  {
    name: "Preferred Installer Program",
    benefits: ["Pro Installer course", "Priority technical support", "Referrals in your area"],
  },
  {
    name: "Preferred Builder Program",
    benefits: ["Planning support from drawings", "Co-marketing materials", "Project feature opportunities"],
  },
  {
    name: "Preferred Retailer Program",
    benefits: ["Product training for your team", "Brochures and display guidance", "A channel contact"],
  },
];

export const platforms = ["Control4", "Crestron", "Lutron", "Savant"];

export const panelComparison = {
  columns: ["Home Management Systems", "Universal Control Packages"],
  rows: [
    ["Interface", "0–10V DC dimming signal", "Relay or low-voltage switching input"],
    ["Zones", "Up to 6 per panel", "Up to 4 per panel"],
    ["Loads", "Up to 6,000W per zone", "Up to 6,000W per zone"],
    ["Typical use", "Dimmed zones through a home platform", "On, off, and level control by platform or switch"],
  ],
};
