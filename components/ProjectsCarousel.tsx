import { selectProjects } from "@/content/projects";
import { href, type ApplicationSlug } from "@/lib/routes";
import { Carousel } from "@/components/Carousel";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";

export function ProjectsCarousel({
  filter = {},
  title,
  showAllHref,
}: {
  filter?: { application?: ApplicationSlug; product?: string };
  title: string;
  showAllHref?: string;
}) {
  const items = selectProjects(filter);
  return (
    <>
      <SectionHeader title={title} link={{ label: "Explore all projects", href: showAllHref ?? href.projects(filter) }} />
      {items.length > 0 ? (
        <Carousel label={title}>
          {items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </Carousel>
      ) : (
        <p className="border border-line p-5 text-muted">No projects to show for this selection yet.</p>
      )}
    </>
  );
}
