/** Placeholder stories. */
import { routeTitles, type AuthorSlug, type StorySlug } from "@/lib/routes";
import type { Story } from "@/lib/types";

export const storyCategories = [
  { value: "homeowner", label: "Homeowner stories" },
  { value: "professional", label: "Professional spotlights" },
  { value: "guides", label: "Guides" },
] as const;

const story = (
  slug: StorySlug,
  author: AuthorSlug,
  category: Story["category"],
  date: string,
  readMinutes: number,
  summary: string,
  products: string[],
  body: [string, string][],
): Story => ({
  slug,
  author,
  title: routeTitles.stories[slug],
  category,
  date,
  readMinutes,
  summary,
  products,
  body: body.map(([heading, text]) => ({ heading, text })),
});

export const stories: Story[] = [
  story("dinner-outside-on-a-cool-night", "sofia-reyes", "homeowner", "2026-11-12", 4,
    "How a sample household planned heat around the dining table, so dinner could run long past sunset.", ["sl-series", "w-wd-series"], [
      ["The table came first", "The goal was to stay outside long after the meal, even as the air turned cool. Planning started at the table, where people sit and linger, and the heaters were placed around it."],
      ["Two zones, one patio", "Separate controls let them warm the dining area for dinner and leave the lounge off until later in the evening, so the heat follows the way the night unfolds."],
      ["What shaped the final plan", "Mounting height and the wind from the open side made the biggest difference. Both shaped where the heaters ended up, and both are worth checking early in any patio plan."],
    ]),
  story("a-pergola-that-works-after-dark", "sofia-reyes", "homeowner", "2026-10-03", 3,
    "A concept pergola where lighting and heating were planned together.", ["motif-collection", "sl-series"], [
      ["Open sky, real comfort", "Infrared warms people and surfaces in its path, so the louvers can stay open."],
      ["Sharing the beams", "Lights, heaters and conduit each had a place before the first hole was drilled."],
    ]),
  story("designing-heat-into-the-ceiling-plan", "mark-ellis", "professional", "2026-09-18", 5,
    "A placeholder designer on drawing recessed heating early.", ["w-wd-series"], [
      ["Early is easier", "Recessed heaters need cavity depth and clearances that are simple to draw and hard to add later."],
      ["Working with the electrician", "Loads and control locations went onto the drawings with the lighting plan."],
    ]),
  story("a-restaurant-patio-that-stays-full", "mark-ellis", "professional", "2026-08-27", 4,
    "A sample operator on zoning heat by section of service.", ["c-cd-series", "motif-collection"], [
      ["Seats are the measure", "The goal was to keep every outdoor table usable on cool evenings."],
      ["Simple for staff", "Labeled zones mean anyone on shift can run the system."],
    ]),
  story("how-to-choose-a-mounting-option", "jenna-park", "guides", "2026-07-15", 6,
    "What to consider for ceiling, recessed, wall, pole, and coastal installations.", ["sl-series", "c-cd-series", "w-wd-series"], [
      ["Look at the structure", "A covered patio offers ceiling and recessed options. An open terrace points toward walls and poles."],
      ["Check the height", "Mounting height changes the footprint and how the warmth feels."],
      ["Consider the air", "Near salt water, ask about the Marine UpGrade in 316 stainless steel."],
    ]),
  story("planning-electrical-for-outdoor-heating", "jenna-park", "guides", "2026-06-02", 5,
    "What to discuss with a licensed electrician before you order.", ["c-cd-series", "w-wd-series"], [
      ["Power available", "Your electrician checks panel capacity, voltage and circuit runs."],
      ["Control locations", "Decide where people will reach for the controls, and which areas share one."],
    ]),
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
