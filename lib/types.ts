import type { ApplicationSlug, AuthorSlug, DocType, Mount, ProjectSlug, RoleSlug, StorySlug } from "@/lib/routes";

export type ProductCategory = "heaters" | "controls" | "automotive";

/** The shape every product card renders, whatever the category. */
export type Product = {
  slug: string;
  category: ProductCategory;
  name: string;
  /** Small label above the name, e.g. "Slim surface mount". */
  label: string;
  summary: string;
  href: string;
  mounts: Mount[];
  wattages: number[];
};

export type Project = {
  slug: ProjectSlug;
  name: string;
  application: ApplicationSlug;
  products: string[];
  location: string;
  credit: string;
  summary: string;
  story: { space: string; need: string; solution: string };
};

export type Doc = {
  id: string;
  title: string;
  product: string | null;
  type: DocType;
  format: "PDF" | "DWG" | "RFA" | "RVT" | "IFC" | "ZIP" | "DOCX";
  size: string;
  updated: string;
  audiences: RoleSlug[];
};

export type Faq = { q: string; a: string };

export type Story = {
  slug: StorySlug;
  title: string;
  category: "homeowner" | "professional" | "guides";
  date: string;
  readMinutes: number;
  summary: string;
  body: { heading: string; text: string }[];
  products: string[];
  author: AuthorSlug;
};

export type Author = {
  slug: AuthorSlug;
  name: string;
  role: string;
  /** Years at Infratech. */
  years: number;
  bio: string[];
  expertise: string[];
  credentials: string[];
};

export type Video = {
  id: string;
  title: string;
  summary: string;
  topic: "installation" | "products" | "projects" | "controls";
  audience: "homeowner" | "pro";
  length: string;
};

export type Cta = { label: string; href: string; variant?: "primary" | "secondary" };
