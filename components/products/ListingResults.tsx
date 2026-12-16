"use client";

import { Suspense, useMemo } from "react";
import { FilterBar, type FilterGroup, type FilterState } from "@/components/FilterBar";
import { ProductCard } from "@/components/ProductCard";
import { ButtonLink, Section, buttonClass } from "@/components/ui";
import { automotive, automotiveUses } from "@/content/automotive";
import { controls, controlTypes, integrations } from "@/content/controls";
import { heaters } from "@/content/heaters";
import { mounting } from "@/content/mounting";
import { selectProducts } from "@/content/products";
import { formatWatts } from "@/lib/format";
import { href, mountValues } from "@/lib/routes";
import type { ProductCategory } from "@/lib/types";
import { useUrlState } from "@/lib/useUrlState";

const slugify = (text: string) => text.toLowerCase().replaceAll(" ", "-");
const capacities = [1500, 2000, 3000, 4000, 6000];

type Config = {
  noun: string;
  groups: FilterGroup[];
  matches: (slug: string, values: FilterState) => boolean;
};

/** A group matches when nothing is selected or any selected value applies. */
const any = (selected: string[] | undefined, own: readonly string[]) =>
  !selected?.length || selected.some((v) => own.includes(v));

const configs: Record<ProductCategory, Config> = {
  heaters: {
    noun: "heaters",
    groups: [
      { key: "mount", label: "Mounting", kind: "mount", options: mounting.map((m) => ({ value: m.value, label: m.label })) },
      {
        key: "elements",
        label: "Elements",
        kind: "segmented",
        anyLabel: "Any",
        options: [
          { value: "single", label: "Single element" },
          { value: "dual", label: "Dual element" },
        ],
      },
      {
        key: "watts",
        label: "Capacity",
        kind: "select",
        anyLabel: "All wattages",
        illustrative: true,
        options: capacities.map((w) => ({ value: String(w), label: formatWatts(w) })),
      },
    ],
    matches: (slug, values) => {
      const h = heaters.find((item) => item.slug === slug)!;
      return any(values.mount, h.mounts) && any(values.elements, h.elements) && any(values.watts, h.wattages.map(String));
    },
  },
  controls: {
    noun: "controls",
    groups: [
      { key: "type", label: "Type", kind: "chips", options: controlTypes.map((t) => ({ value: slugify(t), label: t })) },
      { key: "integration", label: "Integration", kind: "chips", options: [...integrations] },
    ],
    matches: (slug, values) => {
      const c = controls.find((item) => item.slug === slug)!;
      return any(values.type, [slugify(c.type)]) && any(values.integration, c.integrations);
    },
  },
  automotive: {
    noun: "products",
    groups: [{ key: "use", label: "Use", kind: "chips", options: [...automotiveUses] }],
    matches: (slug, values) => any(values.use, automotive.find((item) => item.slug === slug)!.uses),
  },
};

const allowedParams: Record<ProductCategory, Record<string, readonly string[]>> = {
  heaters: { mount: mountValues, elements: ["single", "dual"], watts: capacities.map(String) },
  controls: { type: controlTypes.map(slugify), integration: integrations.map((i) => i.value) },
  automotive: { use: automotiveUses.map((u) => u.value) },
};

function View({
  category,
  values,
  onChange,
}: {
  category: ProductCategory;
  values: FilterState;
  onChange: (next: FilterState) => void;
}) {
  const config = configs[category];
  const results = selectProducts({ category }).filter((p) => config.matches(p.slug, values));

  return (
    <div>
      <FilterBar groups={config.groups} values={values} onChange={onChange} resultCount={results.length} />
      <Section code="S03" name="Results grid" note={category === "heaters" ? "wattages illustrative" : undefined} pad={false}>
        <div className="py-10 lg:py-16">
          <h2 className="sr-only">Results</h2>
          {results.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-line p-8 text-center">
              <p className="h3">No {config.noun} match these filters.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => onChange({})} className={buttonClass("primary")}>
                  Reset filters
                </button>
                <ButtonLink href={href.expert()} variant="secondary">
                  Talk to a heating expert
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}

function FromUrl({ category }: { category: ProductCategory }) {
  const allowed = useMemo(() => allowedParams[category], [category]);
  const [values, setValues] = useUrlState(allowed);
  return <View category={category} values={values} onChange={setValues} />;
}

export function ListingResults({ category }: { category: ProductCategory }) {
  // The fallback is the unfiltered view, so the static HTML still lists every product.
  return (
    <Suspense fallback={<View category={category} values={{}} onChange={() => {}} />}>
      <FromUrl category={category} />
    </Suspense>
  );
}
