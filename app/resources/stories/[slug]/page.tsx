import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCard } from "@/components/ProductCard";
import { AuthorBio, AuthorByline } from "@/components/resources/Author";
import { StoryCard, categoryLabel } from "@/components/resources/StoryCard";
import { IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { selectProducts } from "@/content/products";
import { getAuthor } from "@/content/authors";
import { getStory, stories } from "@/content/stories";
import { formatDate } from "@/lib/format";
import { href, storySlugs } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => storySlugs.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getStory((await params).slug)?.title };
}

export default async function Page({ params }: Props) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  const author = getAuthor(story.author)!;
  const related = stories
    .filter((s) => s.slug !== story.slug)
    .sort((a, b) => Number(b.category === story.category) - Number(a.category === story.category))
    .slice(0, 3);

  return (
    <>
      <Section code="S01" name="Article" pad={false}>
        <Breadcrumbs path={href.story(story.slug)} className="pt-6" />
        <article className="mx-auto max-w-3xl py-12 lg:py-16">
          <h1 className="h1">{story.title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
            {categoryLabel(story)} · {formatDate(story.date)} · {story.readMinutes} min read <IllustrativeTag />
          </p>
          <AuthorByline author={author} />
          <ImagePlaceholder label={`Image: ${story.title.toLowerCase()}`} className="mt-8 aspect-video" />
          <p className="mt-8 text-h3">{story.summary}</p>
          {story.body.map((block) => (
            <div key={block.heading} className="mt-8">
              <h2 className="h3">{block.heading}</h2>
              <p className="mt-3">{block.text}</p>
            </div>
          ))}
          <AuthorBio author={author} />
        </article>
      </Section>
      <Section code="S02" name="Related products" tone="panel">
        <h2 className="h2 mb-8">Related products</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {selectProducts({ ids: story.products }).map((product) => (
            <li key={product.slug} className="bg-white">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Section>
      <Section code="S03" name="Related stories">
        <h2 className="h2 mb-8">Related stories</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <StoryCard story={item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
