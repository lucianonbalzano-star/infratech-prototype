import { automotive } from "@/content/automotive";
import { controls } from "@/content/controls";
import { heaters } from "@/content/heaters";
import { href } from "@/lib/routes";
import type { Product, ProductCategory } from "@/lib/types";

export const products: Product[] = [
  ...heaters.map((h) => ({
    slug: h.slug,
    category: "heaters" as const,
    name: h.name,
    label: h.mountLabel,
    summary: h.summary,
    href: href.heater(h.slug),
    mounts: h.mounts,
    wattages: h.wattages,
  })),
  ...controls.map((c) => ({
    slug: c.slug,
    category: "controls" as const,
    name: c.name,
    label: c.type,
    summary: c.summary,
    href: href.control(c.slug),
    mounts: [],
    wattages: [],
  })),
  ...automotive.map((a) => ({
    slug: a.slug,
    category: "automotive" as const,
    name: a.name,
    label: a.label,
    summary: a.summary,
    href: href.automotiveProduct(a.slug),
    mounts: [],
    wattages: a.wattages,
  })),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Products in the order of `ids` when given, otherwise catalog order. */
export function selectProducts({ ids, category }: { ids?: readonly string[]; category?: ProductCategory } = {}): Product[] {
  const pool = ids ? ids.map(getProduct).filter((p): p is Product => Boolean(p)) : products;
  return pool.filter((p) => !category || p.category === category);
}
