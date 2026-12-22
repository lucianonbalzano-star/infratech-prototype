/** Placeholder projects. Real project names need written approval before launch. */
import type { ApplicationSlug, ProjectCategory, ProjectSlug } from "@/lib/routes";
import { routeTitles } from "@/lib/routes";
import type { Project } from "@/lib/types";

const project = (
  slug: ProjectSlug,
  application: ApplicationSlug,
  products: string[],
  location: string,
  credit: string,
  summary: string,
  space: string,
  need: string,
  solution: string,
): Project => ({
  slug,
  name: routeTitles.projects[slug],
  application,
  products,
  location,
  credit,
  summary,
  story: { space, need, solution },
});

export const projects: Project[] = [
  project("courtyard-dining-room", "patios", ["sl-series", "w-wd-series", "home-management-systems"],
    "Sample location, California", "Placeholder design studio",
    "A concept layout for a courtyard dining room.",
    "A walled courtyard where a covered dining table sits steps from the kitchen.",
    "A way to keep dinner outside after the evening cooled.",
    "Slim heaters along the beam and a recessed heater overhead, each on its own zone for easy control."),
  project("garden-reading-terrace", "patios", ["sl-series", "motif-collection", "solid-state-control-packages"],
    "Sample location, Oregon", "Placeholder landscape architect",
    "A concept layout for a quiet reading terrace.",
    "A small terrace facing the garden, with two lounge chairs.",
    "Comfort in the early morning without a freestanding heater in view.",
    "One wall mounted heater with a patterned fascia and a variable wall control."),
  project("rooftop-breakfast-patio", "hotels", ["sl-series", "c-cd-series", "universal-control-packages", "custom-controls"],
    "Sample location, Washington", "Placeholder hospitality architect",
    "A concept rooftop where breakfast service moves outside.",
    "An exposed rooftop terrace at a small hotel.",
    "Guests chose indoor tables on cool mornings.",
    "Drop pole and wall mounted heaters zoned by seating area."),
  project("louvered-pergola-lounge", "pergolas", ["motif-collection", "sl-series", "value-controls"],
    "Sample location, Colorado", "Placeholder outdoor designer",
    "A concept lounge under a louvered pergola.",
    "A freestanding louvered pergola with a sofa and fire table.",
    "Warmth at seat level when the louvers are open.",
    "Beam mounted heaters on both long sides with a dial control."),
  project("harbor-sidewalk-terrace", "restaurants", ["c-cd-series", "duplex-stack-switches", "enhanced-timer-package"],
    "Sample location, Massachusetts", "Placeholder restaurant designer",
    "Marine-grade heat for a sidewalk terrace by the water.",
    "Sidewalk dining under an awning a short walk from the water.",
    "Equipment had to stand up to coastal exposure and keep the walkway clear.",
    "Marine UpGrade heaters on the facade with switched elements and a closing timer."),
  project("vineyard-dining-patio", "restaurants", ["w-wd-series", "c-cd-series", "inf-input-regulators"],
    "Sample location, Napa Valley", "Placeholder architecture office",
    "Heating recessed into the ceiling of a covered dining patio.",
    "A covered dining patio overlooking planted rows.",
    "A calm ceiling and even comfort across several table groups.",
    "Recessed heaters over each table group with output regulators."),
  project("ridgeline-event-concourse", "stadiums-venues", ["c-cd-series", "motif-collection", "custom-controls", "universal-control-packages"],
    "Sample location, Utah", "Placeholder venue consultant",
    "A concept concourse with zoned overhead heating.",
    "An open concourse beside premium seating.",
    "Heat that staff could run by area as crowds moved.",
    "Suspended heaters on custom controls, scheduled around events."),
  project("fairway-clubhouse-terrace", "country-clubs", ["w-wd-series", "universal-control-packages", "simple-on-off-switches"],
    "Sample location, North Carolina", "Placeholder club architect",
    "A concept clubhouse terrace for evening dining.",
    "A long terrace facing the course.",
    "Members left the terrace soon after sunset.",
    "Flush mounted heaters along the soffit, controlled from the service station."),
  project("northside-detail-shop", "automotive",
    ["comfort-garage-heater", "shop-bay-heater", "detail-bay-panel", "mobile-curing-stand", "enhanced-timer-package"],
    "Sample location, Minnesota", "Placeholder shop owner",
    "Panel curing between bays in a busy detail shop.",
    "A two bay shop with doors that open often.",
    "Comfort at the vehicle without heating the whole building.",
    "Overhead and wall mounted infrared by bay, plus a rolling stand for repairs."),
  project("hillside-dining-terrace", "patios", ["w-wd-series", "home-management-systems"],
    "Sample location, Arizona", "Placeholder residential architect",
    "A concept home terrace with heating recessed into the ceiling.",
    "A covered terrace on a hillside home, with a long dining table facing the view.",
    "Even warmth across the table without heaters in the sightline.",
    "Recessed heaters in the ceiling on two zones, run from the home system."),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectCategories: Record<ProjectCategory, ApplicationSlug[]> = {
  residential: ["patios", "porches", "pergolas", "season-rooms"],
  commercial: ["hotels", "restaurants", "stadiums-venues", "country-clubs"],
  industrial: ["industrial", "automotive"],
};

export function selectProjects({
  application,
  category,
  product,
}: { application?: ApplicationSlug; category?: ProjectCategory; product?: string } = {}) {
  const inCategory = category ? projectCategories[category] : undefined;
  return projects.filter(
    (p) =>
      (!application || p.application === application) &&
      (!inCategory || inCategory.includes(p.application)) &&
      (!product || p.products.includes(product)),
  );
}
