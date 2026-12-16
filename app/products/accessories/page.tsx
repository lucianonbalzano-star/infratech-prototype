import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { SectionHeader } from "@/components/SectionHeader";
import { ImagePlaceholder, Section } from "@/components/ui";
import { accessories, accessoriesIntro } from "@/content/accessories";
import { productSections } from "@/content/categories";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Accessories" };

export default function Page() {
  return (
    <>
      <Section code="S01" name="Breadcrumbs and intro" pad={false}>
        <Breadcrumbs path={href.accessories()} className="pt-6" />
        <div className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
          <div className="lg:col-span-5">
            <p className="mb-3 text-sm font-medium text-muted">Accessories</p>
            <h1 className="h1">Colors and fascias for every design.</h1>
            <p className="mt-4">{accessoriesIntro}</p>
          </div>
          <ImagePlaceholder
            label="Video: accessories overview (the client's video from the homepage design)"
            className="min-h-64 lg:col-span-6 lg:col-start-7"
          />
        </div>
      </Section>

      <Section code="S02" name="Accessories grid">
        <ul className="grid gap-6 md:grid-cols-3">
          {accessories.map((accessory) => (
            <li key={accessory.slug}>
              <Link href={href.accessory(accessory.slug)} className="group flex h-full flex-col border border-line p-4 hover:border-ink md:p-5">
                <ImagePlaceholder label={`Image: ${accessory.name}`} />
                <p className="mt-5 text-sm font-medium text-muted">{accessory.label}</p>
                <h2 className="h3 mt-1 underline-offset-4 group-hover:underline">{accessory.name}</h2>
                <p className="mt-2 text-sm text-muted">{accessory.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S03" name="Other categories" tone="panel">
        <SectionHeader title="Explore the rest of our products." />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {productSections
            .filter((s) => s.key !== "accessories")
            .map((other) => (
              <li key={other.key}>
                <CategoryCard image={other.image} title={other.name} text={other.text} href={other.href} linkLabel={other.linkLabel} />
              </li>
            ))}
        </ul>
      </Section>

      <ClosingCTA code="S04" />
    </>
  );
}
