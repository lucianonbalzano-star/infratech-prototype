"use client";

import { Suspense, useState } from "react";
import { X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Chip, Section, buttonClass } from "@/components/ui";
import { getProduct, products } from "@/content/products";
import { selectProjects } from "@/content/projects";
import { applicationSlugs, routeTitles, type ApplicationSlug } from "@/lib/routes";
import { useUrlState, type UrlValues } from "@/lib/useUrlState";

const PAGE = 9;

const allowed = { application: applicationSlugs, product: products.map((p) => p.slug) };

const chipLabels: Record<ApplicationSlug, string> = {
  patios: "Patios",
  porches: "Porches",
  pergolas: "Pergolas",
  "season-rooms": "Season rooms",
  industrial: "Industrial",
  hotels: "Hotels",
  restaurants: "Restaurants",
  "stadiums-venues": "Stadiums & venues",
  "country-clubs": "Country clubs",
  automotive: "Automotive",
};

function View({ values, onChange }: { values: UrlValues; onChange: (next: UrlValues) => void }) {
  const application = values.application?.[0] as ApplicationSlug | undefined;
  const product = values.product?.[0];
  const results = selectProjects({ application, product });
  const [limit, setLimit] = useState(PAGE);
  const set = (key: string, value?: string) => {
    setLimit(PAGE);
    onChange({ ...values, [key]: value ? [value] : [] });
  };
  const active = [
    application && { key: "application", label: routeTitles.applications[application] },
    product && { key: "product", label: getProduct(product)!.name },
  ].filter((item): item is { key: string; label: string } => Boolean(item));

  return (
    <>
      <Section code="S02" name="Filters" tone="panel" pad={false}>
        <div className="flex flex-col gap-5 py-6">
          {/* Fieldsets default to min-content width, which would push the page sideways. */}
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-semibold">Application</legend>
            <div className="no-scrollbar -m-1 flex gap-2 overflow-x-auto p-1 md:flex-wrap">
              <Chip pressed={!application} onClick={() => set("application")}>
                All
              </Chip>
              {applicationSlugs.map((slug) => (
                <Chip key={slug} pressed={application === slug} onClick={() => set("application", slug)}>
                  {chipLabels[slug]}
                </Chip>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="gallery-product" className="mb-2 block text-sm font-semibold">
              Product
            </label>
            <select
              id="gallery-product"
              value={product ?? ""}
              onChange={(e) => set("product", e.target.value)}
              className="min-h-10 w-full border border-line bg-white px-3 text-sm sm:w-80"
            >
              <option value="">All products</option>
              {(["heaters", "controls", "automotive"] as const).map((category) => (
                <optgroup key={category} label={category[0].toUpperCase() + category.slice(1)}>
                  {products
                    .filter((p) => p.category === category)
                    .map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>
      </Section>

      <Section code="S03" name="Project grid" pad={false}>
        <div className="py-10 lg:py-16">
          <h2 className="sr-only">Projects</h2>
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <p aria-live="polite" className="mr-2 text-sm font-medium">
              {results.length} {results.length === 1 ? "project" : "projects"}
            </p>
            {active.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-label={`Remove filter ${item.label}`}
                onClick={() => set(item.key)}
                className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1 text-sm"
              >
                {item.label}
                <X aria-hidden className="size-3.5" />
              </button>
            ))}
            {active.length > 0 && (
              <button type="button" onClick={() => onChange({})} className="px-2 py-1 text-sm font-medium underline underline-offset-4">
                Clear filters
              </button>
            )}
          </div>
          {results.length ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, limit).map((item) => (
                <li key={item.slug}>
                  <ProjectCard project={item} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-line p-8 text-center">
              <p className="h3">No projects match these filters.</p>
              <button type="button" onClick={() => onChange({})} className={`${buttonClass("primary")} mt-6`}>
                Clear filters
              </button>
            </div>
          )}
          {results.length > limit && (
            <div className="mt-10 text-center">
              <button type="button" onClick={() => setLimit(limit + PAGE)} className={buttonClass("secondary")}>
                Load more
              </button>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}

function FromUrl() {
  const [values, setValues] = useUrlState(allowed);
  return <View values={values} onChange={setValues} />;
}

export function Gallery() {
  return (
    <Suspense fallback={<View values={{}} onChange={() => {}} />}>
      <FromUrl />
    </Suspense>
  );
}
