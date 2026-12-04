import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { StartingChip } from "@/components/planning/StartingChip";
import { ButtonLink, Section } from "@/components/ui";
import { designAssistFaqs } from "@/content/faqs";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Design Assist" };

const steps = [
  ["Draw your space", "Add walls, ceiling height and the places people sit or work."],
  ["Place your heaters", "Try positions and mounting options and see approximate coverage."],
  ["Get a project summary", "Save a layout and product list to share with your installer."],
];

export default function DesignAssistPage() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/planning/design-assist"
        eyebrow="Design Assist"
        title="Plan the heat around your space."
        body={<p>Try electric heater positions in your own layout before you commit to a mounting plan.</p>}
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
        <h2 className="h2 mb-8">Prefer some help?</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">We plan it with you</h3>
            <p className="mb-6 mt-2 text-muted">Share a few details and our team designs a layout with you.</p>
            <ButtonLink href={href.freeHeatingPlan()} className="mt-auto">
              Free Heating Plan
            </ButtonLink>
          </li>
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">Planning a commercial space?</h3>
            <p className="mb-6 mt-2 text-muted">Review coverage, operation and the investment with our commercial team.</p>
            <ButtonLink href={href.roiReview()} variant="secondary" className="mt-auto">
              Commercial ROI Review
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
