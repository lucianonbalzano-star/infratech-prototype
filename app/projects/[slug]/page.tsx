import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ImageGallery } from "@/components/Lightbox";
import { ProductCard } from "@/components/ProductCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { getProduct, selectProducts } from "@/content/products";
import { getProject, projects } from "@/content/projects";
import { href, projectSlugs, routeTitles } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => projectSlugs.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getProject((await params).slug)?.name };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  // Same application first, then projects that share a product.
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      project: p,
      score: (p.application === project.application ? 10 : 0) + p.products.filter((id) => project.products.includes(id)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const story = [
    ["The setting", project.story.space],
    ["What they needed", project.story.need],
    ["What we designed", project.story.solution],
  ];

  return (
    <>
      <Section code="S01" name="Hero" pad={false}>
        <Breadcrumbs path={href.project(project.slug)} className="py-6" />
        <ImagePlaceholder label={`Image: ${project.name}, wide view with heaters on`} className="aspect-[4/3] md:aspect-[21/9]" />
        <div className="py-10">
          <h1 className="h1">{project.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
            Placeholder project <IllustrativeTag />
          </p>
          <dl className="mt-8 grid gap-6 border-y border-line py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-muted">Location</dt>
              <dd className="mt-1">{project.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Application</dt>
              <dd className="mt-1">
                <Link href={href.application(project.application)} className="underline underline-offset-4">
                  {routeTitles.applications[project.application]}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Design credit</dt>
              <dd className="mt-1">{project.credit}</dd>
            </div>
            <div>
              <dt className="text-muted">Products used</dt>
              <dd className="mt-1">
                {project.products.map((id, index) => (
                  <span key={id}>
                    {index > 0 && ", "}
                    <Link href={getProduct(id)!.href} className="underline underline-offset-4">
                      {getProduct(id)!.name}
                    </Link>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section code="S02" name="Story" pad={false}>
        <div className="grid gap-8 pb-16 md:grid-cols-3 md:gap-6 lg:pb-24">
          {story.map(([title, text]) => (
            <div key={title}>
              <h2 className="h3">{title}</h2>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section code="S03" name="Image gallery" tone="panel">
        <h2 className="h2 mb-8">Gallery</h2>
        <ImageGallery
          images={["wide view at dusk", "heater mounting detail", "seating under the heaters", "control location", "approach to the space", "evening with guests"].map(
            (view) => `Image: ${project.name}, ${view}`,
          )}
        />
      </Section>

      <Section code="S04" name="Products used">
        <h2 className="h2 mb-8">Products used</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {selectProducts({ ids: project.products }).map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S05" name="Related projects" tone="panel">
        <h2 className="h2 mb-8">Related projects</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {related.map(({ project: item }) => (
            <li key={item.slug} className="bg-white">
              <ProjectCard project={item} />
            </li>
          ))}
        </ul>
        <ButtonLink href={href.designAssist()} className="mt-10">
          Plan a similar space
        </ButtonLink>
      </Section>
    </>
  );
}
