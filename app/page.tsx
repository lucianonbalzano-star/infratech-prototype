import { AudienceCards } from "@/components/AudienceCards";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { CoastNote, MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { defaultProof } from "@/components/ProofStrip";
import { SectionHeader } from "@/components/SectionHeader";
import { Section, TextLink } from "@/components/ui";
import { categories, productSections } from "@/content/categories";
import { href, mountValues } from "@/lib/routes";

const audiences = [
  { title: "A space at home", text: "Bring reliable warmth to a patio, deck, or outdoor room.", href: href.application("residential") },
  { title: "A commercial space", text: "Plan heating around your guests, layout, and day-to-day operation.", href: href.applications("commercial") },
  { title: "A project for a client", text: "Find specification guidance, technical documents, and design support.", href: href.professionals() },
  { title: "Installation and service", text: "Find drawings, installation guides, and compatibility references.", href: href.role("installers-electricians") },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        variant="fullBleed"
        fillViewport
        title="Warmth, wherever."
        ctas={[{ label: "Explore the right heater for your space", href: href.heaters(), variant: "secondary" }]}
        image="Image: family lingering at a heated patio table after dinner"
        proof={defaultProof}
      />

      <Section code="S02" name="Product categories">
        <SectionHeader title="Find the right heating system for you." />
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
          {productSections.filter((s) => s.key !== "automotive" && s.key !== "mounting").map((category) => (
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
        <TextLink href={categories.automotive.href} className="mt-6 underline">
          Browse automotive products
        </TextLink>
        <h3 className="mb-3 mt-12 text-sm font-semibold">Explore all mounting options</h3>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {mountValues.map((value) => (
            <li key={value}>
              <MountingTile value={value} />
            </li>
          ))}
        </ul>
        <CoastNote variant="build" />
      </Section>

      <Section code="S03" name="What are you planning?" pad={false}>
        <div className="pb-16 lg:pb-24">
          <SectionHeader
            eyebrow="Start with your space"
            title="Tell us what you're working on."
            text="Find the products, examples, and support that fit your project."
          />
          <AudienceCards cards={audiences} />
        </div>
      </Section>

      <DesignAssistPromo code="S04" />

      <Section code="S05" name="Projects carousel">
        <ProjectsCarousel title="See warmth in every setting." />
      </Section>

      <ClosingCTA
        code="S06"
        title="Let's find the best heating system for you."
      />
    </>
  );
}
