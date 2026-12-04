import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { StoriesList } from "@/components/resources/StoriesList";
import { categoryLabel } from "@/components/resources/StoryCard";
import { IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { stories } from "@/content/stories";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Stories & guides" };

export default function Page() {
  const featured = stories[0];
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/resources/stories"
        title="Stories from spaces people stay in."
        body={<p>Homeowner stories, professional spotlights and practical guides to planning outdoor heating.</p>}
      />
      <Section code="S02" name="Featured story" pad={false}>
        <Link href={href.story(featured.slug)} className="group grid gap-6 pb-4 lg:grid-cols-12">
          <ImagePlaceholder label={`Image: ${featured.title.toLowerCase()}`} className="aspect-video lg:col-span-7" />
          <span className="flex flex-col justify-center lg:col-span-5">
            <span className="flex flex-wrap items-center gap-2 text-sm text-muted">
              Featured · {categoryLabel(featured)} <IllustrativeTag />
            </span>
            <span className="h2 mt-2 underline-offset-4 group-hover:underline">{featured.title}</span>
            <span className="mt-3 text-muted">{featured.summary}</span>
          </span>
        </Link>
      </Section>
      <StoriesList />
    </>
  );
}
