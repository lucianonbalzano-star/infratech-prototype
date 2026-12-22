/** Form field definitions and confirmation copy. */
import type { Confirmation, Field, FormStep } from "@/components/Stepper";
import { documents } from "@/content/documents";
import { products } from "@/content/products";
import { href, type ContactAudience } from "@/lib/routes";

const opts = (...labels: string[]) => labels.map((label) => ({ value: label, label }));
const productOptions = products.map((p) => ({ value: p.slug, label: p.name }));

const name: Field = { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true };
const email: Field = { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true };
const phone: Field = { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true };
const zip: Field = { name: "zip", label: "ZIP code", type: "zip", required: true, autoComplete: "postal-code", half: true };
const company: Field = { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", half: true };

export const freeHeatingPlanSteps: FormStep[] = [
  {
    name: "Your space",
    fields: [
      { name: "spaceType", label: "Space type", type: "select", required: true, options: opts("Covered patio", "Open patio", "Pergola", "Deck", "Rooftop", "Other") },
      { name: "size", label: "Dimensions of your space", type: "text", required: true, hint: "Length × width, for example, 20 × 14 ft.", half: true },
      { name: "height", label: "Ceiling or mounting height", type: "text", required: true, hint: "For example, 9 ft.", half: true },
      { name: "cover", label: "Covered or open", type: "radio", required: true, options: opts("Covered", "Open") },
    ],
  },
  {
    name: "Your project",
    fields: [
      { name: "stage", label: "Project stage", type: "radio", required: true, options: opts("Planning", "Under construction", "Existing space") },
      { name: "timeline", label: "Timeline", type: "select", required: true, options: opts("As soon as possible", "1–3 months", "3–6 months", "Later or not sure") },
      { name: "products", label: "Products of interest", type: "checkboxes", options: productOptions.filter((o) => products.find((p) => p.slug === o.value)?.category !== "automotive") },
      { name: "plans", label: "Plans or photos", type: "file", hint: "A drawing or a photo helps." },
    ],
  },
  {
    name: "Contact",
    fields: [
      name,
      email,
      phone,
      zip,
      { name: "role", label: "Your role", type: "select", required: true, options: opts("Homeowner", "Designer (architect, engineer, interior or landscape)", "Builder", "Installer", "Other") },
    ],
  },
];

export const freeHeatingPlanConfirmation: Confirmation = {
  title: "Thanks. We have your project.",
  body: "Our team will review your space and follow up with a heat coverage map and layout plan.",
  links: [
    { label: "Project gallery", href: href.projects() },
    { label: "Heaters", href: href.heaters() },
  ],
};

export const roiSteps: FormStep[] = [
  {
    name: "Your venue",
    fields: [
      { name: "venue", label: "Venue type", type: "select", required: true, options: opts("Restaurant", "Hotel", "Stadium or venue", "Country club", "Other") },
      { name: "seats", label: "Outdoor seats today", type: "number", required: true, half: true },
      { name: "area", label: "Outdoor area in sq ft", type: "number", required: true, half: true },
    ],
  },
  {
    name: "How you operate",
    fields: [
      { name: "months", label: "Months the space is used today", type: "number", required: true, half: true },
      { name: "nights", label: "Extra nights per week you'd like", type: "number", required: true, half: true },
      { name: "spend", label: "Average spend per guest in dollars", type: "number", required: true, half: true },
    ],
  },
  { name: "Contact", fields: [name, company, { name: "role", label: "Role", type: "text", required: true, half: true }, email, { ...phone, required: true }] },
];

export const roiConfirmation: Confirmation = {
  title: "Thanks. Your review request is in.",
  body: "Our commercial team will go through your numbers with you. Estimates are not shown online.",
  links: [
    { label: "Commercial applications", href: href.applications("commercial") },
    { label: "Restaurant projects", href: href.projects({ application: "restaurants" }) },
  ],
};

export const expertSteps: FormStep[] = [
  {
    name: "Your question",
    fields: [
      {
        name: "audience",
        label: "I’m a…",
        type: "radio",
        required: true,
        options: [
          { value: "homeowner", label: "Homeowner" },
          { value: "commercial", label: "Commercial owner or operator" },
          { value: "trade", label: "Trade professional" },
        ],
      },
      { name: "product", label: "Product", type: "select", options: productOptions },
      { name: "message", label: "Message", type: "textarea", required: true },
      name,
      email,
      phone,
      zip,
    ],
  },
];

export const expertConfirmations: Record<ContactAudience, Confirmation> = {
  homeowner: {
    title: "Thanks. We will help with your space.",
    body: "An Infratech specialist will reply with next steps for your home, in plain language.",
    links: [
      { label: "Project gallery", href: href.projects() },
      { label: "Heaters", href: href.heaters() },
    ],
  },
  commercial: {
    title: "Thanks. Our commercial team has your message.",
    body: "We will follow up about heat coverage, zoning, and operation for your venue.",
    links: [
      { label: "Commercial applications", href: href.applications("commercial") },
      { label: "Commercial ROI Review", href: href.roiReview() },
    ],
  },
  trade: {
    title: "Thanks. Our trade team has your message.",
    body: "Expect a reply with the specification or technical contact who fits your project.",
    links: [
      { label: "Technical Library", href: href.library() },
      { label: "Professionals overview", href: href.professionals() },
    ],
  },
};

export const supportSteps: FormStep[] = [
  {
    name: "Your request",
    fields: [
      { name: "product", label: "Model", type: "select", required: true, options: productOptions },
      {
        name: "doc",
        label: "Document",
        type: "select",
        options: (values) =>
          documents.filter((d) => !values.product || d.product === values.product || d.product === null).map((d) => ({ value: d.id, label: d.title })),
      },
      { name: "issue", label: "Issue type", type: "select", required: true, options: opts("Installation", "Wiring", "Controls", "Replacement parts", "Warranty", "Other") },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "photo", label: "Photo", type: "file", hint: "A photo of the label or wiring helps." },
      name,
      email,
      phone,
      zip,
    ],
  },
];

export const supportConfirmation: Confirmation = {
  title: "Thanks. Your support request is in.",
  body: "Our support team will reply with the model and document you shared in front of them.",
  links: [
    { label: "Common questions", href: href.faq() },
    { label: "Technical Library", href: href.library() },
  ],
};

export const registerSteps: FormStep[] = [
  {
    name: "Registration",
    fields: [
      { name: "product", label: "Model", type: "select", required: true, options: productOptions },
      { name: "serial", label: "Serial number", type: "text", required: true, half: true },
      { name: "purchased", label: "Purchase date", type: "date", required: true, half: true },
      { name: "installer", label: "Installer", type: "text", hint: "Company or person who installed it." },
      { name: "address", label: "Installation address", type: "text", required: true, autoComplete: "street-address" },
      name,
      email,
      phone,
      zip,
    ],
  },
];

export const registerConfirmation: Confirmation = {
  title: "Thanks. Your heater is registered.",
  body: "Keep your serial number and proof of purchase with your records.",
  links: [
    { label: "Support & Warranty", href: href.support() },
    { label: "Technical Library", href: href.library() },
  ],
};

const message: Field = { name: "message", label: "Message", type: "textarea", required: true };
const shortFields: Field[] = [name, company, { name: "role", label: "Role", type: "text", required: true, half: true }, email, zip];

export const lunchAndLearnSteps: FormStep[] = [{ name: "Request", fields: [...shortFields, message] }];

export const tradeProgramSteps: FormStep[] = [
  {
    name: "Inquiry",
    fields: [
      { name: "program", label: "Program", type: "select", required: true, options: opts("Preferred Installer Program", "Preferred Builder Program", "Preferred Retailer Program") },
      { name: "businessType", label: "Business type", type: "select", required: true, options: opts("Dealer", "Distributor", "Wholesaler", "E-commerce") },
      ...shortFields,
      message,
    ],
  },
];

export const partnershipSteps: FormStep[] = [
  {
    name: "Inquiry",
    fields: [
      { name: "business", label: "Business name", type: "text", required: true, autoComplete: "organization" },
      { name: "businessType", label: "Business type", type: "select", required: true, options: opts("Dealer", "Distributor", "Wholesaler", "E-commerce") },
      { name: "market", label: "Market", type: "text", required: true, hint: "Region or customers you serve." },
      name,
      email,
      phone,
    ],
  },
];

export const tradeConfirmation = (title: string, body: string): Confirmation => ({
  title,
  body,
  links: [
    { label: "Professionals overview", href: href.professionals() },
    { label: "Technical Library", href: href.library() },
  ],
});

const submittalDocs = opts(
  "3-part specification",
  "Specification sheet",
  "BIM file",
  "CAD file",
  "Revit family",
  "Installation guide",
  "Wiring diagram",
  "Warranty",
);

export const submittalSteps: FormStep[] = [
  {
    name: "Products",
    fields: [
      { name: "products", label: "Products in this submittal", type: "checkboxes", required: true, options: productOptions.filter((o) => products.find((p) => p.slug === o.value)?.category !== "automotive") },
      { name: "mount", label: "Mounting", type: "select", options: opts("Ceiling mount", "Flush mount", "Wall mount", "Drop pole mount", "Pole mount", "Not decided yet") },
    ],
  },
  {
    name: "Documents",
    fields: [
      { name: "docs", label: "Documents to include", type: "checkboxes", required: true, options: submittalDocs },
      { name: "package", label: "Package format", type: "radio", required: true, options: opts("One combined PDF", "ZIP with separate files") },
    ],
  },
  {
    name: "Project",
    fields: [
      { name: "project", label: "Project name", type: "text", required: true, half: true },
      { name: "location", label: "Project location", type: "text", hint: "City and state.", half: true },
      { name: "phase", label: "Design phase", type: "radio", required: true, options: opts("Schematic design", "Design development", "Construction documents", "Bidding") },
      { ...email, hint: "We send the package here and save it for your next project." },
      { name: "firm", label: "Firm", type: "text", autoComplete: "organization", half: true },
    ],
  },
];

export const submittalConfirmation: Confirmation = {
  title: "Your submittal package is ready.",
  body: "On the live site the package downloads now and a copy goes to your email. Your project is saved, so your next submittal starts from here.",
  links: [
    { label: "Technical Library", href: href.library({ audience: "designers" }) },
    { label: "Request specification assistance", href: href.expert({ audience: "trade", from: "designers" }) },
  ],
};
