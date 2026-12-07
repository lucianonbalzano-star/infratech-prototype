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
        title="Hotter heat, in action."
        body={<p>Browse projects by setting or by the products used.</p>}
      />
      <Gallery />
      <ClosingCTA code="S04" />
    </>
  );
}
