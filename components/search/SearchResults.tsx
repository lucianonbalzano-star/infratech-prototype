"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { IllustrativeTag, Section, buttonClass } from "@/components/ui";
import { docTypeLabels, documents } from "@/content/documents";
import { getProduct, products } from "@/content/products";
import { href, routes } from "@/lib/routes";

const popular = [
  { label: "Heaters", href: href.heaters() },
  { label: "Controls", href: href.controls() },
  { label: "Technical Library", href: href.library() },
  { label: "Design Assist", href: href.designAssist() },
  { label: "Common questions", href: href.faq() },
  { label: "Project gallery", href: href.projects() },
];

type Result = { label: string; detail: string; href: string };

function find(query: string): { title: string; results: Result[] }[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (...texts: string[]) => {
    const haystack = texts.join(" ").toLowerCase();
    return words.length > 0 && words.every((word) => haystack.includes(word));
  };
  const productPaths = new Set(products.map((p) => p.href));
  return [
    {
      title: "Products",
      results: products
        .filter((p) => matches(p.name, p.label, p.summary, p.category))
        .map((p) => ({ label: p.name, detail: p.summary, href: p.href })),
    },
    {
      title: "Documents",
      results: documents
        .filter((d) => matches(d.title, docTypeLabels[d.type], d.product ? getProduct(d.product)!.name : ""))
        .map((d) => ({
          label: d.title,
          detail: `${docTypeLabels[d.type]} · ${d.format}`,
          href: d.product ? href.library({ product: d.product, type: d.type }) : href.library({ q: d.title }),
        })),
    },
    {
      title: "Pages",
      results: routes
        .filter((r) => !productPaths.has(r.path) && r.path !== "/_sitemap" && r.path !== "/search" && matches(r.title, r.group, r.path))
        .map((r) => ({ label: r.title, detail: r.group, href: r.path })),
    },
  ].filter((group) => group.results.length > 0);
}

function Popular() {
  return (
    <ul className="mt-4 flex flex-wrap gap-3">
      {popular.map((link) => (
        <li key={link.label}>
          <Link href={link.href} className={buttonClass("secondary")}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function View({ query }: { query: string }) {
  const router = useRouter();
  const [text, setText] = useState(query);
  const groups = find(query);
  const total = groups.reduce((sum, g) => sum + g.results.length, 0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(href.search(text.trim()));
  };

  return (
    <Section code="S01" name="Search results">
      <h1 className="h1">Search</h1>
      <form role="search" onSubmit={submit} className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row">
        <label htmlFor="page-search" className="sr-only">
          Search products, documents, and pages
        </label>
        <input
          id="page-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-12 w-full border border-ink bg-white px-4"
        />
        <button type="submit" className={buttonClass("primary")}>
          Search
        </button>
      </form>

      {query && (
        <p className="mt-6 flex flex-wrap items-center gap-3">
          <span aria-live="polite">
            {total} {total === 1 ? "result" : "results"}
          </span>
          <Link href={href.search()} aria-label="Clear search" className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1 text-sm">
            {query}
            <X aria-hidden className="size-3.5" />
          </Link>
        </p>
      )}

      {total === 0 ? (
        <div className="mt-10">
          <h2 className="h3">{query ? `Nothing found for "${query}".` : "Popular links"}</h2>
          {query && <p className="mt-2 text-muted">Try a series name, or start with a popular link.</p>}
          <Popular />
        </div>
      ) : (
        groups.map((group) => (
          <div key={group.title} className="mt-10">
            <h2 className="h3 border-b border-ink pb-3">
              {group.title} ({group.results.length})
            </h2>
            <ul>
              {group.results.slice(0, 12).map((result) => (
                <li key={`${result.href}-${result.label}`} className="border-b border-line">
                  <Link href={result.href} className="group block py-3">
                    <span className="font-medium underline-offset-4 group-hover:underline">{result.label}</span>
                    {result.href.startsWith("/projects/") && <IllustrativeTag className="ml-2" />}
                    <span className="block text-sm text-muted">{result.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {group.title === "Documents" && group.results.length > 12 && (
              <Link href={href.library({ q: query })} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
                See more in the Technical Library
              </Link>
            )}
          </div>
        ))
      )}
    </Section>
  );
}

function FromUrl() {
  const query = useSearchParams().get("q") ?? "";
  return <View key={query} query={query} />;
}

export function SearchResults() {
  return (
    <Suspense fallback={<View query="" />}>
      <FromUrl />
    </Suspense>
  );
}
