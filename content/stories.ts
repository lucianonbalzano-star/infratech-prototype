/** Placeholder stories. */
import { routeTitles, type StorySlug } from "@/lib/routes";
import type { Story } from "@/lib/types";

export const storyCategories = [
  { value: "homeowner", label: "Homeowner stories" },
  { value: "professional", label: "Professional spotlights" },
  { value: "guides", label: "Guides" },
] as const;

const story = (
  slug: StorySlug,
  category: Story["category"],
  date: string,
  readMinutes: number,
  summary: string,
  products: string[],
  body: [string, string][],
): Story => ({
  slug,
  title: routeTitles.stories[slug],
  category,
  date,
  readMinutes,
  summary,
  products,
  body: body.map(([heading, text]) => ({ heading, text })),
});

export const stories: Story[] = [
  story("dinner-outside-on-a-cool-night", "homeowner", "2026-11-12", 4,
    "How a sample household planned heat around the family table.", ["sl-series", "w-wd-series"], [
      ["The table came first", "The family wanted to stay outside after the meal. Planning started with where people sit, not where a heater might fit."],
      ["Two zones, one patio", "Separate controls let the dining area run while the lounge stays off."],
      ["What they would check again", "Mounting height and wind from the open side shaped the final positions."],
    ]),
  story("a-pergola-that-works-after-dark", "homeowner", "2026-10-03", 3,
    "A concept pergola where lighting and heating were planned together.", ["motif-collection", "sl-series"], [
      ["Open sky, real comfort", "Infrared warms people and surfaces in its path, so the louvers can stay open."],
      ["Sharing the beams", "Lights, heaters and conduit each had a place before the first hole was drilled."],
    ]),
  story("designing-heat-into-the-ceiling-plan", "professional", "2026-09-18", 5,
    "A placeholder designer on drawing recessed heating early.", ["w-wd-series"], [
      ["Early is easier", "Recessed heaters need cavity depth and clearances that are simple to draw and hard to add later."],
      ["Working with the electrician", "Loads and control locations went onto the drawings with the lighting plan."],
    ]),
  story("a-restaurant-patio-that-stays-full", "professional", "2026-08-27", 4,
    "A sample operator on zoning heat by section of service.", ["c-cd-series", "motif-collection"], [
      ["Seats are the measure", "The goal was to keep every outdoor table usable on cool evenings."],
      ["Simple for staff", "Labeled zones mean anyone on shift can run the system."],
    ]),
  story("how-to-choose-a-mounting-option", "guides", "2026-07-15", 6,
    "Ceiling, recessed, wall, drop pole, floor pole or coastal.", ["sl-series", "c-cd-series", "w-wd-series"], [
      ["Look at the structure", "A covered patio offers ceiling and recessed options. An open terrace points toward walls and poles."],
      ["Check the height", "Mounting height changes the footprint and how the warmth feels."],
      ["Consider the air", "Near salt water, ask about the Marine UpGrade in 316 stainless steel."],
    ]),
  story("planning-electrical-for-outdoor-heating", "guides", "2026-06-02", 5,
    "What to discuss with a licensed electrician before you order.", ["c-cd-series", "w-wd-series"], [
      ["Power available", "Your electrician checks panel capacity, voltage and circuit runs."],
      ["Control locations", "Decide where people will reach for the controls, and which areas share one."],
    ]),
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
