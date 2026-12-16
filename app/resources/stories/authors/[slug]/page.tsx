import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCTA } from "@/components/ClosingCTA";
import { AuthorAvatar } from "@/components/resources/Author";
import { StoryCard } from "@/components/resources/StoryCard";
import { IllustrativeTag, Section } from "@/components/ui";
import { getAuthor } from "@/content/authors";
import { stories } from "@/content/stories";
import { authorSlugs, href } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => authorSlugs.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const author = getAuthor((await params).slug);
  return { title: author ? `${author.name}, ${author.role}` : undefined };
}

export default async function Page({ params }: Props) {
  const author = getAuthor((await params).slug);
  if (!author) notFound();
  const written = stories.filter((s) => s.author === author.slug);

  return (
    <>
      <Section code="S01" name="Author profile" pad={false}>
        <Breadcrumbs path={href.author(author.slug)} className="pt-6" />
        <div className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
          <div className="lg:col-span-3">
            <AuthorAvatar author={author} size="lg" />
          </div>
          <div className="lg:col-span-8">
            <p className="mb-3 text-sm font-medium text-muted">Content Hub author</p>
            <h1 className="h1">{author.name}</h1>
            <p className="mt-2 text-h3 text-muted">
              {author.role} · {author.years} years at Infratech <IllustrativeTag />
            </p>
            <div className="mt-6 max-w-2xl space-y-4">
              {author.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section code="S02" name="Expertise and credentials" tone="panel">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-6">
          <div>
            <h2 className="h3">Writes about</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {author.expertise.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h3">
              Credentials <IllustrativeTag />
            </h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {author.credentials.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section code="S03" name="Articles by this author">
        <h2 className="h2 mb-8">Articles by {author.name.split(" ")[0]}</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {written.map((story) => (
            <li key={story.slug}>
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCTA
        code="S04"
        title={`Have a question for ${author.name.split(" ")[0]}?`}
        text="Our team can help with your space, your heater, and the details in between."
        primary={{ label: "Talk to a heating expert", href: href.expert() }}
        secondary={{ label: "Back to the Content Hub", href: href.stories() }}
      />
    </>
  );
}
