import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui";

export function CategoryCard({
  image,
  title,
  text,
  href,
  linkLabel,
}: {
  image: string;
  title: string;
  text: string;
  href: string;
  linkLabel?: string;
}) {
  return (
    <Link href={href} className="group flex h-full flex-col">
      <ImagePlaceholder label={image} />
      <h3 className="h3 mt-5">{title}</h3>
      <p className="mt-2 text-sm text-muted">{text}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 group-hover:underline">
        {linkLabel ?? `Explore ${title}`}
        <ArrowUpRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}
