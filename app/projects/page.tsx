import type { Metadata } from "next";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/projects/Gallery";

export const metadata: Metadata = { title: "Project gallery" };

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/projects"
        title="See how others put warmth to work."
        body={<p>Browse sample projects by the kind of space or the product used. Names and details are placeholders until clients approve them.</p>}
      />
      <Gallery />
      <ClosingCTA code="S04" />
    </>
  );
}
