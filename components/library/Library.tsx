"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, IllustrativeTag, Section, buttonClass, cx } from "@/components/ui";
import { docTypeLabels, documents, getDoc } from "@/content/documents";
import { getProduct, products } from "@/content/products";
import { formatDate } from "@/lib/format";
import { BIM_CAD_REVIT, docTypeValues, href, roleSlugs, routeTitles, type DocType, type RoleSlug } from "@/lib/routes";
import { useUrlState, type UrlValues } from "@/lib/useUrlState";

const bimGroup: DocType[] = ["bim", "cad", "revit"];

const allowed = {
  q: null,
  product: products.map((p) => p.slug),
  type: [...docTypeValues, BIM_CAD_REVIT],
  audience: roleSlugs,
};

/** The URL alias stands for all three model file types. */
const expandTypes = (list: string[] = []) => [...new Set(list.flatMap((v) => (v === BIM_CAD_REVIT ? bimGroup : [v as DocType])))];
const collapseTypes = (list: string[]) =>
  bimGroup.every((t) => list.includes(t)) ? [BIM_CAD_REVIT, ...list.filter((t) => !bimGroup.includes(t as DocType))] : list;

type Facet = { key: "product" | "type" | "audience"; label: string; options: { value: string; label: string }[] };

const facets: Facet[] = [
  { key: "product", label: "Product", options: products.map((p) => ({ value: p.slug, label: p.name })) },
  { key: "type", label: "File type", options: docTypeValues.map((t) => ({ value: t, label: docTypeLabels[t] })) },
  { key: "audience", label: "Audience", options: roleSlugs.map((r) => ({ value: r, label: routeTitles.roles[r] })) },
];

type Selected = Record<Facet["key"], string[]>;

function Facets({ selected, toggle }: { selected: Selected; toggle: (key: Facet["key"], value: string) => void }) {
  return (
    <div className="space-y-6">
      {facets.map((facet) => (
        <fieldset key={facet.key}>
          <legend className="mb-2 text-sm font-semibold">{facet.label}</legend>
          <div className={cx("space-y-1", facet.key === "product" && "max-h-56 overflow-y-auto border border-line p-2")}>
            {facet.options.map((option) => (
              <label key={option.value} className="flex cursor-pointer items-center gap-2 py-1 text-sm">
                <input
                  type="checkbox"
                  checked={selected[facet.key].includes(option.value)}
                  onChange={() => toggle(facet.key, option.value)}
                  className="size-4 accent-ink"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

type Sort = { key: "title" | "updated"; direction: 1 | -1 };

function View({ values, onChange }: { values: UrlValues; onChange: (next: UrlValues) => void }) {
  const query = values.q?.[0] ?? "";
  const selected: Selected = {
    product: values.product ?? [],
    type: expandTypes(values.type),
    audience: values.audience ?? [],
  };
  const [sort, setSort] = useState<Sort>({ key: "title", direction: 1 });
  const [toast, setToast] = useState(0);
  const [lastDoc, setLastDoc] = useState<string>();
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(0), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const commit = (next: Partial<Selected> & { q?: string }) => {
    const merged = { ...selected, ...next };
    const q = next.q ?? query;
    onChange({
      q: q ? [q] : [],
      product: merged.product,
      type: collapseTypes(merged.type),
      audience: merged.audience,
    });
  };
  const toggle = (key: Facet["key"], value: string) => {
    const list = selected[key];
    commit({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };

  const term = query.trim().toLowerCase();
  const results = documents
    .filter((doc) => {
      const product = doc.product ? getProduct(doc.product) : undefined;
      return (
        (!term || [doc.title, product?.name, doc.product].some((text) => text?.toLowerCase().includes(term))) &&
        (!selected.product.length || (doc.product && selected.product.includes(doc.product))) &&
        (!selected.type.length || selected.type.includes(doc.type)) &&
        (!selected.audience.length || doc.audiences.some((a: RoleSlug) => selected.audience.includes(a)))
      );
    })
    .sort((a, b) => a[sort.key].localeCompare(b[sort.key]) * sort.direction);

  const chips = [
    ...(query ? [{ id: "q", label: `Search: ${query}`, remove: () => commit({ q: "" }) }] : []),
    ...facets.flatMap((facet) =>
      selected[facet.key].map((value) => ({
        id: `${facet.key}-${value}`,
        label: facet.options.find((o) => o.value === value)?.label ?? value,
        remove: () => toggle(facet.key, value),
      })),
    ),
  ];
  const clear = () => onChange({});

  // Carry the product in view, and the last document touched, into the support form.
  const helpProduct = selected.product[0];
  const helpDoc = results.length === 1 ? results[0].id : lastDoc;
  const helpDocProduct = getDoc(helpDoc ?? "")?.product;
  const help = href.contactSupport({
    product: helpProduct ?? helpDocProduct ?? undefined,
    doc: !helpProduct || helpDocProduct === helpProduct ? helpDoc : undefined,
  });

  const header = (key: Sort["key"], label: string) => (
    <th scope="col" aria-sort={sort.key === key ? (sort.direction === 1 ? "ascending" : "descending") : "none"} className="p-3">
      <button
        type="button"
        onClick={() => setSort({ key, direction: sort.key === key && sort.direction === 1 ? -1 : 1 })}
        className="inline-flex items-center gap-1 font-semibold"
      >
        {label}
        {sort.key !== key ? (
          <ArrowUpDown aria-hidden className="size-3.5" />
        ) : sort.direction === 1 ? (
          <ArrowUp aria-hidden className="size-3.5" />
        ) : (
          <ArrowDown aria-hidden className="size-3.5" />
        )}
      </button>
    </th>
  );

  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath={href.library()}
        title="Technical Library"
        body={<p>Installation guides, specification sheets, model files, and wiring diagrams for Infratech products.</p>}
      >
        <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-8">
          <label htmlFor="library-search" className="mb-2 block text-sm font-medium">
            Search by model, series or document
          </label>
          <div className="relative">
            <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2" />
            <input
              id="library-search"
              type="search"
              value={query}
              onChange={(e) => commit({ q: e.target.value })}
              placeholder="Search by model, series, or document"
              className="min-h-14 w-full border border-ink bg-white pl-12 pr-4 placeholder:text-muted"
            />
          </div>
        </form>
      </PageHero>

      <Section code="S02" name="Filters" note="and S03 results" pad={false}>
        <div className="grid gap-8 pb-16 lg:grid-cols-12 lg:gap-6">
          <aside aria-label="Filters" className="hidden lg:col-span-3 lg:block">
            <Facets selected={selected} toggle={toggle} />
          </aside>

          <div data-section="S03" className="relative min-w-0 lg:col-span-9">
            <span className="annotation-label absolute -top-6 right-0 bg-ink px-2 py-1 text-[11px] font-medium leading-4 text-white">
              S03 · Results table · values illustrative
            </span>
            <h2 className="sr-only">Documents</h2>
            <button
              type="button"
              onClick={() => drawer.current?.showModal()}
              className={cx(buttonClass("secondary"), "mb-4 lg:hidden")}
            >
              <SlidersHorizontal aria-hidden className="size-4" />
              Filters{chips.length > 0 && ` (${chips.length})`}
            </button>

            <div className="mb-4 flex flex-wrap items-center gap-2">
              <p aria-live="polite" className="mr-2 text-sm font-medium">
                {results.length} {results.length === 1 ? "document" : "documents"}
              </p>
              {chips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  aria-label={`Remove filter ${chip.label}`}
                  onClick={chip.remove}
                  className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1 text-sm"
                >
                  {chip.label}
                  <X aria-hidden className="size-3.5" />
                </button>
              ))}
              {chips.length > 0 && (
                <button type="button" onClick={clear} className="px-2 py-1 text-sm font-medium underline underline-offset-4">
                  Clear all
                </button>
              )}
              <span className="ml-auto text-sm text-muted">
                Sizes and dates <IllustrativeTag />
              </span>
            </div>

            {results.length ? (
              <div className="relative overflow-x-auto border border-line" role="region" aria-label="Documents table" tabIndex={0}>
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead className="border-b border-ink bg-panel">
                    <tr>
                      {header("title", "Document")}
                      <th scope="col" className="p-3">Product</th>
                      <th scope="col" className="p-3">Type</th>
                      <th scope="col" className="p-3">Format</th>
                      <th scope="col" className="p-3">Size</th>
                      {header("updated", "Updated")}
                      <th scope="col" className="p-3">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((doc) => (
                      <tr key={doc.id} className="border-b border-line align-top">
                        <th scope="row" className="p-3 font-medium">{doc.title}</th>
                        <td className="p-3">{doc.product ? getProduct(doc.product)?.name : "All products"}</td>
                        <td className="p-3">{docTypeLabels[doc.type]}</td>
                        <td className="p-3">{doc.format}</td>
                        <td className="whitespace-nowrap p-3">{doc.size}</td>
                        <td className="whitespace-nowrap p-3">{formatDate(doc.updated)}</td>
                        <td className="p-3">
                          <div className="flex gap-3">
                            {["Open", "Download"].map((action) => (
                              <button
                                key={action}
                                type="button"
                                aria-label={`${action} ${doc.title}`}
                                onClick={() => {
                                  setLastDoc(doc.id);
                                  setToast((n) => n + 1);
                                }}
                                className="font-medium underline underline-offset-4"
                              >
                                {action}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="border border-line p-8 text-center">
                <p className="h3">No documents match these filters.</p>
                <button type="button" onClick={clear} className={cx(buttonClass("primary"), "mt-6")}>
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section code="S04" name="Help row" tone="panel">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="h2">{"Can't find what you need?"}</h2>
          <ButtonLink href={help}>Contact support</ButtonLink>
        </div>
      </Section>

      <dialog
        ref={drawer}
        aria-label="Filters"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 open:flex open:flex-col"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
          <p className="h3">Filters</p>
          <button type="button" aria-label="Close filters" onClick={() => drawer.current?.close()} className="flex size-11 items-center justify-center">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <Facets selected={selected} toggle={toggle} />
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line p-4">
          <button type="button" onClick={clear} className={buttonClass("secondary")}>
            Clear all
          </button>
          <button type="button" onClick={() => drawer.current?.close()} className={buttonClass("primary")}>
            Show {results.length}
          </button>
        </div>
      </dialog>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-16 z-50 flex justify-center px-4">
        {toast > 0 && <p className="bg-ink px-4 py-3 text-sm font-medium text-white">Prototype: file not attached</p>}
      </div>
    </>
  );
}

function FromUrl() {
  const [values, setValues] = useUrlState(allowed);
  return <View values={values} onChange={setValues} />;
}

export function Library() {
  return (
    <Suspense fallback={<View values={{}} onChange={() => {}} />}>
      <FromUrl />
    </Suspense>
  );
}
