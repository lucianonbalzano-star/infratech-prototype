import Link from "next/link";
import { IllustrativeTag, TextLink, cx } from "@/components/ui";
import { href } from "@/lib/routes";
import type { Author } from "@/lib/types";

/** Round photo placeholder. */
export function AuthorAvatar({ author, size = "sm" }: { author: Author; size?: "sm" | "lg" }) {
  return (
    <span
      role="img"
      aria-label={`Image: portrait of ${author.name}`}
      className={cx(
        "flex shrink-0 items-center justify-center rounded-full bg-placeholder text-center text-ink",
        size === "sm" ? "size-12 text-[10px]" : "size-40 p-4 text-sm",
      )}
    >
      {size === "sm" ? "Photo" : `Image: portrait of ${author.name}`}
    </span>
  );
}

/** Byline under the article title. */
export function AuthorByline({ author }: { author: Author }) {
  return (
    <div className="mt-6 flex items-center gap-3">
      <AuthorAvatar author={author} />
      <p className="text-sm">
        By{" "}
        <Link href={href.author(author.slug)} className="font-semibold underline underline-offset-4 hover:no-underline">
          {author.name}
        </Link>
        <span className="block text-muted">
          {author.role} <IllustrativeTag />
        </span>
      </p>
    </div>
  );
}

/** About-the-author box at the end of an article. */
export function AuthorBio({ author }: { author: Author }) {
  return (
    <aside aria-label="About the author" className="mt-12 flex flex-col gap-4 border-y border-line py-8 sm:flex-row sm:items-start">
      <AuthorAvatar author={author} />
      <div>
        <p className="text-sm font-medium text-muted">About the author</p>
        <p className="h3 mt-1">{author.name}</p>
        <p className="text-sm text-muted">
          {author.role} · {author.years} years at Infratech <IllustrativeTag />
        </p>
        <p className="mt-3">{author.bio[0]}</p>
        <TextLink href={href.author(author.slug)} className="mt-4">
          More from {author.name.split(" ")[0]}
        </TextLink>
      </div>
    </aside>
  );
}
