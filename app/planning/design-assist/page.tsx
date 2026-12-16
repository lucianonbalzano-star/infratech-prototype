import type { Metadata } from "next";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ProjectTypeChoice } from "@/components/planning/ProjectTypeChoice";
import { ButtonLink, Section } from "@/components/ui";
import { designAssistFaqs } from "@/content/faqs";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Design Assist" };

const steps = [
  ["Sketch your space", "Set up walls, ceiling height, and the activity zones where people gather, like the dining table or the patio bar."],
  ["Place your heaters", "Try positions and mounting options, and see the approximate heat coverage for each zone."],
  ["Generate a heating plan", "Get recommended heaters, controls, and accessories, with the mounting and configuration that best fit your activity zones."],
  ["Share your plan", "Save the plan and product list to share with your installer or our team."],
];

export default function DesignAssistPage() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/planning/design-assist"
        eyebrow="Design Assist"
        title="Picture your space, warm all evening."
        body={
          <p>
            Start with your space and the activity zones in it, from the dining table to the lounge. Design Assist helps you plan heat coverage around each zone, so every
            seat stays comfortable.
          </p>
        }
      >
        <h2 className="mt-10 text-sm font-semibold">How it works</h2>
        <ol className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <Section code="S02" name="Home or commercial, then configurator" pad={false}>
        <div className="pb-16 lg:pb-24">
          <ProjectTypeChoice />
        </div>
      </Section>

      <Section code="S03" name="Assisted planning" tone="panel">
        <h2 className="h2 mb-8">Prefer to have us plan it for you?</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">Request a complimentary heating plan.</h3>
            <p className="mb-6 mt-2 text-muted">Share the dimensions of your space and a few details, and our team will plan the layout for you.</p>
            <ButtonLink href={href.freeHeatingPlan()} className="mt-auto">
              Request a complimentary heating plan
            </ButtonLink>
          </li>
          <li className="flex flex-col items-start border border-line bg-white p-6">
            <h3 className="h3">Planning a commercial space?</h3>
            <p className="mb-6 mt-2 text-muted">Talk through heat coverage, day-to-day operation, and the investment.</p>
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
