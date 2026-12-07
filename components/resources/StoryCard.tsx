import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";
import { storyCategories } from "@/content/stories";
import { formatDate } from "@/lib/format";
import { href } from "@/lib/routes";
import type { Story } from "@/lib/types";

export const categoryLabel = (story: Story) => storyCategories.find((c) => c.value === story.category)!.label;

export function StoryCard({ story }: { story: Story }) {
  return (
    <Link href={href.story(story.slug)} className="group flex h-full flex-col border border-line p-4 hover:border-ink">
      <ImagePlaceholder label={`Image: ${story.title.toLowerCase()}`} />
      <span className="mt-4 text-sm text-muted">
        {categoryLabel(story)} · {formatDate(story.date)} <IllustrativeTag />
      </span>
      <span className="h3 mt-1 underline-offset-4 group-hover:underline">{story.title}</span>
      <span className="mt-2 text-sm text-muted">{story.summary}</span>
      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium">
        {story.category === "guides" ? "Read guide" : "Read story"} <ArrowUpRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}
