import type { Metadata } from "next";
import { CategoryCard } from "@/components/CategoryCard";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink, Section } from "@/components/ui";
import { applicationsIn, type ApplicationGroup } from "@/content/applications";
import { projects } from "@/content/projects";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Applications" };

function Group({ group }: { group: ApplicationGroup }) {
  const items = applicationsIn(group);
  return (
    <ul className={items.length > 2 ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-6 md:grid-cols-2"}>
      {items.map((item) => (
        <li key={item.slug}>
          <CategoryCard
            image={`Image: ${item.name.toLowerCase()} space with heaters on`}
            title={item.name}
            text={item.cardText}
            href={href.application(item.slug)}
          />
        </li>
      ))}
    </ul>
  );
}

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/applications"
        title="Heat for every space people gather."
        body={<p>Electric infrared heaters and controls for homes, commercial spaces, and workspaces, indoors and out. Start with the space you want people to enjoy.</p>}
      />
      <Section code="S02" name="At home" id="at-home" tone="panel">
        <h2 className="h2 mb-8">At home</h2>
        <Group group="at-home" />
      </Section>
      <Section code="S03" name="Commercial spaces" id="commercial">
        <h2 className="h2 mb-8">Commercial spaces</h2>
        <Group group="commercial" />
        <div className="mt-12 flex flex-col gap-4 border border-ink p-6 md:flex-row md:items-center md:justify-between">
          <p className="h3">Planning a commercial space? Review the investment.</p>
          <ButtonLink href={href.roiReview()} className="shrink-0">
            Commercial ROI Review
          </ButtonLink>
        </div>
      </Section>
      <Section code="S04" name="Workspaces" id="workspaces" tone="panel">
        <h2 className="h2 mb-8">Workspaces</h2>
        <Group group="workspaces" />
      </Section>
      <Section code="S05" name="Inspiration teaser">
        <SectionHeader title="Places people want to stay." link={{ label: "Explore all projects", href: href.projects() }} />
        <ul className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCTA code="S06" />
    </>
  );
}
