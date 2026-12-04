// Hidden component preview. Not in the route registry or any nav.
import type { Metadata } from "next";
import { AudienceCards } from "@/components/AudienceCards";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { DocLinks } from "@/components/DocLinks";
import { FAQAccordion } from "@/components/FAQAccordion";
import { MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { ProofStrip } from "@/components/ProofStrip";
import { SectionHeader } from "@/components/SectionHeader";
import { IllustrativeTag, Section } from "@/components/ui";
import { selectProducts } from "@/content/products";
import { projects } from "@/content/projects";
import { href, mountValues } from "@/lib/routes";
import { FilterPreview, StepperPreview } from "./preview";

export const metadata: Metadata = { title: "Component preview" };

export default function ComponentsPage() {
  return (
    <>
      <PageHero
        variant="split"
        eyebrow="Preview"
        title="Every shared component on one page."
        body="Used to review patterns in isolation."
        ctas={[{ label: "Pages", href: href.sitemap() }]}
        image="Image: heater under a pergola"
        proof={["Hand-built in the USA", "Residential & commercial applications", "3-year warranty"]}
      />
      <Section code="C01" name="Breadcrumbs, proof, tags">
        <Breadcrumbs path="/products/heaters/sl-series" />
        <ProofStrip className="mt-6" />
        <p className="mt-6">
          160 sq ft <IllustrativeTag />
        </p>
      </Section>
      <Section code="C02" name="SectionHeader, CategoryCard, MountingTile" tone="panel">
        <SectionHeader eyebrow="Eyebrow" title="Section header." text="Right side text." link={{ label: "A link", href: href.about() }} />
        <div className="grid gap-6 md:grid-cols-3">
          <CategoryCard image="Image: heaters" title="Heaters" text="Category card." href={href.heaters()} />
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
          {mountValues.map((value) => (
            <li key={value}>
              <MountingTile value={value} showTrade />
            </li>
          ))}
        </ul>
      </Section>
      <Section code="C03" name="AudienceCards">
        <AudienceCards cards={[{ title: "A space at home", text: "Sample.", href: href.application("residential") }]} />
      </Section>
      <Section code="C04" name="ProductCard, ProjectCard">
        <div className="grid gap-6 md:grid-cols-3">
          <ProductCard product={selectProducts()[0]} />
          <ProjectCard project={projects[0]} />
        </div>
      </Section>
      <Section code="C05" name="Carousels">
        <ProductCarousel title="Product carousel." category="heaters" />
        <div className="mt-16">
          <ProjectsCarousel title="Projects carousel." />
        </div>
      </Section>
      <DesignAssistPromo code="C06" />
      <Section code="C07" name="FAQAccordion, DocLinks">
        <FAQAccordion items={[{ q: "First question?", a: "First answer." }, { q: "Second question?", a: "Second answer." }]} />
        <DocLinks className="mt-10" items={[{ label: "Installation guide", type: "installation-guide" }, { label: "Specification sheet", type: "spec-sheet" }, { label: "BIM, CAD & Revit", type: "bim-cad-revit" }]} />
      </Section>
      <Section code="C08" name="FilterBar" contained={false}>
        <FilterPreview />
      </Section>
      <Section code="C09" name="Stepper">
        <div className="max-w-2xl">
          <StepperPreview />
        </div>
      </Section>
      <ClosingCTA code="C10" />
    </>
  );
}
