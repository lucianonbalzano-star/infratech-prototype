import Link from "next/link";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DocLinks, type DocLinkItem } from "@/components/DocLinks";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { IllustrativeTag, Section } from "@/components/ui";
import { selectProducts } from "@/content/products";
import type { Cta } from "@/lib/types";

/** Short detail page shared by mounting options and accessories. */
export function MiniDetail({
  path,
  eyebrow,
  title,
  body,
  image,
  ctas,
  bestFor,
  facts,
  heaters,
  heatersTitle,
  docs,
  note,
  related,
}: {
  path: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  ctas: Cta[];
  bestFor: string[];
  facts: [string, string][];
  heaters: string[];
  heatersTitle: string;
  docs: DocLinkItem[];
  note?: React.ReactNode;
  related?: { label: string; href: string };
}) {
  return (
    <>
      <PageHero variant="split" breadcrumbPath={path} eyebrow={eyebrow} title={title} body={<p>{body}</p>} image={image} ctas={ctas} />

      <Section code="S02" name="At a glance" tone="panel">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 className="h2">Best for</h2>
            <ul className="mt-6 space-y-3">
              {bestFor.map((item) => (
                <li key={item} className="border-b border-line pb-3">
                  {item}
                </li>
              ))}
            </ul>
            {note}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="h2 flex items-center gap-3">
              At a glance <IllustrativeTag />
            </h2>
            <dl className="mt-6 border-t border-line">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-3 gap-4 border-b border-line py-3">
                  <dt className="font-medium">{label}</dt>
                  <dd className="col-span-2">{value}</dd>
                </div>
              ))}
            </dl>
            {related && (
              <Link href={related.href} className="mt-6 inline-block font-medium underline underline-offset-4">
                {related.label}
              </Link>
            )}
          </div>
        </div>
      </Section>

      <Section code="S03" name="Compatible heaters">
        <SectionHeader title={heatersTitle} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {selectProducts({ ids: heaters }).map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S04" name="Technical documentation" tone="panel">
        <h2 className="h2 mb-8">Technical documentation</h2>
        <DocLinks items={docs} columns={docs.length === 4 ? 4 : 3} />
      </Section>

      <ClosingCTA code="S05" />
    </>
  );
}
