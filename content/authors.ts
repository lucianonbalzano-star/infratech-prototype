/** Placeholder authors for the Content Hub. Replace with real people, photos, and their consent. */
import { routeTitles, type AuthorSlug } from "@/lib/routes";
import type { Author } from "@/lib/types";

const author = (slug: AuthorSlug, a: Omit<Author, "slug" | "name">): Author => ({
  slug,
  name: routeTitles.authors[slug],
  ...a,
});

export const authors: Author[] = [
  author("sofia-reyes", {
    role: "Outdoor living design consultant",
    years: 11,
    bio: [
      "Sofia helps homeowners plan heat around the way they actually use their patios, from the dinner table to the fire pit.",
      "Before joining Infratech she worked as a residential landscape designer, so she starts every plan with the space, not the product.",
    ],
    expertise: ["Residential patio planning", "Pergolas and covered terraces", "Lighting and heat together"],
    credentials: ["Certified landscape designer"],
  }),
  author("mark-ellis", {
    role: "Commercial applications engineer",
    years: 15,
    bio: [
      "Mark works with architects, engineers, and restaurant operators to plan heat for patios, venues, and hospitality spaces.",
      "He specializes in recessed and multi-zone systems, and in getting heating onto the drawings early.",
    ],
    expertise: ["Recessed and ceiling heat", "Multi-zone controls", "Hospitality and venues"],
    credentials: ["Professional Engineer (PE)", "AIA continuing education presenter"],
  }),
  author("jenna-park", {
    role: "Product specialist",
    years: 8,
    bio: [
      "Jenna answers the questions people ask before they buy: which heater, where to mount it, and what the electrician needs to know.",
      "She writes the Infratech guides and works closely with our support and engineering teams in Southern California.",
    ],
    expertise: ["Mounting options", "Electrical planning", "Coastal and marine installs"],
    credentials: ["Infratech factory-trained"],
  }),
];

export const getAuthor = (slug: string) => authors.find((a) => a.slug === slug);
