import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { href, routeTitles } from "@/lib/routes";
import type { Project } from "@/lib/types";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";

export function ProjectCard({ project, headingLevel: Heading = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  return (
    <Link href={href.project(project.slug)} className="group flex h-full flex-col border border-line p-4 hover:border-ink">
      <ImagePlaceholder label={`Image: ${project.name}, heaters in use`} />
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-muted">
        {routeTitles.applications[project.application]}
        <IllustrativeTag />
      </p>
      <Heading className="h3 mt-1">{project.name}</Heading>
      <p className="mt-2 text-sm text-muted">{project.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium underline-offset-4 group-hover:underline">
        {project.application === "automotive" ? "View layout" : "View project"}
        <ArrowUpRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}
