import { href } from "@/lib/routes";
import type { ProductCategory } from "@/lib/types";

export const categories: Record<
  ProductCategory,
  {
    key: ProductCategory;
    name: string;
    href: string;
    eyebrow: string;
    title: string;
    intro: string;
    text: string;
    linkLabel: string;
    image: string;
  }
> = {
  heaters: {
    key: "heaters",
    name: "Heaters",
    href: href.heaters(),
    eyebrow: "Electric outdoor heaters",
    title: "Heaters for every kind of space, indoors and out.",
    intro:
      "Compare profiles, mounting options, and capacities across our electric infrared heaters, rated for indoor and outdoor spaces and hand-built in the USA. Filter by how and where you need to mount.",
    text: "Compare heater profiles, mounting options, and heat coverage for your space.",
    linkLabel: "Explore heaters",
    image: "Image: heater mounted over an outdoor dining table",
  },
  controls: {
    key: "controls",
    name: "Controls",
    href: href.controls(),
    eyebrow: "Heating controls",
    title: "Control the heat. Enjoy the evening.",
    intro:
      "From a single switch to zoned systems that connect with your smart home, choose how your outdoor heating is run.",
    text: "Adjust heat in a single area or manage several zones independently.",
    linkLabel: "Compare controls",
    image: "Image: wall control beside a patio door",
  },
  automotive: {
    key: "automotive",
    name: "Automotive",
    href: href.automotive(),
    eyebrow: "Automotive equipment",
    title: "Infrared heat for the shop floor.",
    intro: "Electric infrared equipment for paint curing, shop comfort, and detailing, directed where the work happens.",
    text: "Equipment for paint curing, shop comfort, and detailing.",
    linkLabel: "Explore automotive",
    image: "Image: infrared curing stand beside a car",
  },
};

export type ProductSection = { key: string; name: string; href: string; text: string; linkLabel: string; image: string };

/** Products menu order agreed with the client: Heaters, Controls, Mounting Options, Accessories, Automotive. */
export const productSections: ProductSection[] = [
  categories.heaters,
  categories.controls,
  {
    key: "mounting",
    name: "Mounting options",
    href: href.mountingOptions(),
    text: "Five ways to mount a heater, from flush in the ceiling to a floor-mounted pole.",
    linkLabel: "Explore mounting options",
    image: "Image: heater flush-mounted in a covered patio ceiling",
  },
  {
    key: "accessories",
    name: "Accessories",
    href: href.accessories(),
    text: "Finish your heater with Motif fascias, mounting hardware, or coastal upgrades.",
    linkLabel: "Explore accessories",
    image: "Image: Motif fascia samples beside a C-Series heater",
  },
  categories.automotive,
];
