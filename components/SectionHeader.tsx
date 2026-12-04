import type { ReactNode } from "react";
import { TextLink, cx } from "@/components/ui";

export function SectionHeader({
  eyebrow,
  title,
  text,
  link,
  as: Heading = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  link?: { label: string; href: string };
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cx("mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-sm font-medium text-muted">{eyebrow}</p>}
        <Heading className={Heading === "h1" ? "h1" : "h2"}>{title}</Heading>
      </div>
      {(text || link) && (
        <div className="max-w-md space-y-3 md:shrink-0 md:basis-2/5 md:text-right">
          {text && <p className="text-muted md:text-left">{text}</p>}
          {link && <TextLink href={link.href}>{link.label}</TextLink>}
        </div>
      )}
    </div>
  );
}
