import { AudienceCards } from "@/components/AudienceCards";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { defaultProof } from "@/components/ProofStrip";
import { SectionHeader } from "@/components/SectionHeader";
import { Section } from "@/components/ui";
import { categories } from "@/content/categories";
import { href, mountValues } from "@/lib/routes";

const audiences = [
  { title: "A space at home", text: "Bring reliable warmth to a patio, deck, or outdoor room.", href: href.application("residential") },
  { title: "A commercial space", text: "Plan heating around your guests, layout, and day-to-day operation.", href: href.applications("commercial") },
  { title: "A project for a client", text: "Find specification guidance, technical documents, and design support.", href: href.role("architects-designers") },
  { title: "I'm installing or servicing a heater", text: "Find drawings, installation guides, and compatibility references.", href: href.role("installers-electricians") },
  { title: "I'm a dealer or distributor", text: "Find Trade Programs, resources, and partnership support.", href: href.role("dealers-distributors") },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        variant="fullBleed"
        fillViewport
        title="Stay outside for one more story."
        ctas={[{ label: "Find the right heater for your space", href: href.heaters(), variant: "secondary" }]}
        image="Image: family lingering at a heated patio table after dinner"
        proof={defaultProof}
      />

      <Section code="S02" name="Product categories">
        <SectionHeader title="Find the right heating system for your space." />
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
          {Object.values(categories).map((category) => (
            <li key={category.key}>
              <CategoryCard
                image={category.image}
                title={category.name}
                text={category.text}
                href={category.href}
                linkLabel={category.linkLabel}
              />
            </li>
          ))}
        </ul>
        <h3 className="mb-3 mt-12 text-sm font-semibold">Browse heaters by mounting option</h3>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {mountValues.map((value) => (
            <li key={value}>
              <MountingTile value={value} />
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S03" name="What are you planning?" pad={false}>
        <div className="pb-16 lg:pb-24">
          <SectionHeader
            eyebrow="Start with your space"
            title="What are you planning?"
            text="Find the products, examples, and support that fit your project."
          />
          <AudienceCards cards={audiences} />
        </div>
      </Section>

      <DesignAssistPromo code="S04" />

      <Section code="S05" name="Projects carousel">
        <ProjectsCarousel title="See how others put warmth to work." />
      </Section>

      <ClosingCTA code="S06" />
    </>
  );
}
