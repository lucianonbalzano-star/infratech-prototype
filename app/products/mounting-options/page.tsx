import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCTA } from "@/components/ClosingCTA";
import { CoastNote, MountingIcon } from "@/components/Mounting";
import { SectionHeader } from "@/components/SectionHeader";
import { CategoryCard } from "@/components/CategoryCard";
import { ButtonLink, IllustrativeTag, Section } from "@/components/ui";
import { productSections } from "@/content/categories";
import { mounting } from "@/content/mounting";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Mounting options" };

export default function Page() {
  return (
    <>
      <Section code="S01" name="Breadcrumbs and intro" pad={false}>
        <Breadcrumbs path={href.mountingOptions()} className="pt-6" />
        <div className="max-w-2xl py-12 lg:py-16">
          <p className="mb-3 text-sm font-medium text-muted">Mounting options</p>
          <h1 className="h1">Five ways to mount the heat.</h1>
          <p className="mt-4">
            Start from the structure you have: a ceiling, a wall, a high or open-beam ceiling, or open ground. Each option lists the heaters that support it.
          </p>
        </div>
      </Section>

      <Section code="S02" name="Mounting options grid">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mounting.map((option) => (
            <li key={option.value}>
              <Link href={href.mountingOption(option.value)} className="group flex h-full flex-col border border-line p-6 hover:border-ink">
                <MountingIcon type={option.value} />
                <p className="mt-4 text-sm text-muted">{option.label}</p>
                <h2 className="h3 mt-1 underline-offset-4 group-hover:underline">{option.trade}</h2>
                <p className="mt-2 text-sm text-muted">{option.detail.body}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-sm">
                  {option.clearance} <IllustrativeTag />
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <CoastNote className="mt-8" />
      </Section>

      <Section code="S03" name="Help banner" tone="panel">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="h2">Not sure which mount fits?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={href.designAssist()}>Try Design Assist</ButtonLink>
            <ButtonLink href={href.freeHeatingPlan()} variant="secondary">
              Have our team plan it for you
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section code="S04" name="Other categories">
        <SectionHeader title="Explore the rest of our products." />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {productSections
            .filter((s) => s.key !== "mounting")
            .map((other) => (
              <li key={other.key}>
                <CategoryCard image={other.image} title={other.name} text={other.text} href={other.href} linkLabel={other.linkLabel} />
              </li>
            ))}
        </ul>
      </Section>

      <ClosingCTA code="S05" />
    </>
  );
}
