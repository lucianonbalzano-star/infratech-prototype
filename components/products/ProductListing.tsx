import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink, Section } from "@/components/ui";
import { categories, productSections } from "@/content/categories";
import { href } from "@/lib/routes";
import type { ProductCategory } from "@/lib/types";
import { ControlChooser } from "./ControlChooser";
import { ListingResults } from "./ListingResults";

export function ProductListing({ category }: { category: ProductCategory }) {
  const current = categories[category];
  const others = productSections.filter((c) => c.key !== category);

  return (
    <>
      <Section code="S01" name="Breadcrumbs and intro" pad={false}>
        <Breadcrumbs path={current.href} className="pt-6" />
        <div className="max-w-2xl py-12 lg:py-16">
          <p className="mb-3 text-sm font-medium text-muted">{current.eyebrow}</p>
          <h1 className="h1">{current.title}</h1>
          <p className="mt-4">{current.intro}</p>
        </div>
      </Section>

      {category === "controls" && <ControlChooser />}

      <ListingResults category={category} />

      <Section code="S04" name="Help banner" tone="panel">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="h2">Not sure which one fits?</h2>
          <div className="flex flex-col gap-6 sm:flex-row">
            <div>
              <p className="mb-2 font-medium">Plan it yourself</p>
              <ButtonLink href={href.designAssist()}>Open Design Assist</ButtonLink>
            </div>
            <div>
              <p className="mb-2 font-medium">Have our team plan it for you</p>
              <ButtonLink href={href.freeHeatingPlan()} variant="secondary">
                Request a complimentary heating plan
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section code="S05" name="Other categories">
        <SectionHeader title="Explore the rest of our products." />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.key}>
              <CategoryCard image={other.image} title={other.name} text={other.text} href={other.href} linkLabel={other.linkLabel} />
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCTA code="S06" />
    </>
  );
}
