import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { StartingChip } from "@/components/planning/StartingChip";
import { ButtonLink, Section } from "@/components/ui";
import { designAssistFaqs } from "@/content/faqs";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Design Assist" };

const steps = [
  ["Draw your layout", "Add walls, ceiling height, and the places people gather."],
  ["Place your heaters", "Try positions and mounting options, and see approximate coverage."],
  ["Share your plan", "Save a layout and product list to share with your installer."],
];

export default function DesignAssistPage() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/planning/design-assist"
        eyebrow="Design Assist"
        title="Find the right spot for every heater."
        body={<p>Sketch your layout, try heater positions, and see the warmth take shape before you choose a mounting plan.</p>}
      >
        <h2 className="mt-10 text-sm font-semibold">How it works</h2>
        <ol className="mt-3 grid gap-4 sm:grid-cols-3">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t border-ink pt-3">
              <h3 className="font-medium">
                {index + 1}. {title}
              </h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </PageHero>

      <Section code="S02" name="Configurator placeholder" pad={false}>
        <div className="pb-16 lg:pb-24">
          <h2 className="sr-only">Configurator</h2>
          <StartingChip />
          <div className="flex min-h-[640px] items-center justify-center border-2 border-dashed border-muted bg-panel p-8 text-center">
            <p className="h3">Design Assist app embeds here</p>
          </div>
        </div>
      </Section>

      <Section code="S03" name="Assisted planning" tone="panel">
        <h2 className="h2 mb-8">Prefer to plan it with us?</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">Start with a free heating plan.</h3>
            <p className="mb-6 mt-2 text-muted">Share a few details and our team will design a layout with you.</p>
            <ButtonLink href={href.freeHeatingPlan()} className="mt-auto">
              Get a free heating plan
            </ButtonLink>
          </li>
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">Planning a commercial space?</h3>
            <p className="mb-6 mt-2 text-muted">Talk through coverage, day-to-day operation, and the investment.</p>
            <ButtonLink href={href.roiReview()} variant="secondary" className="mt-auto">
              Talk to our commercial team
            </ButtonLink>
          </li>
        </ul>
      </Section>

      <Section code="S04" name="FAQ">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-4">Before you start</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <FAQAccordion items={designAssistFaqs} />
          </div>
        </div>
      </Section>
    </>
  );
}
