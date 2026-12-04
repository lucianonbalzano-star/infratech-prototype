import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, type DocTypeParam, type RoleSlug } from "@/lib/routes";
import { cx } from "@/components/ui";

export type DocLinkItem = {
  label: string;
  description?: string;
  product?: string;
  type?: DocTypeParam;
  audience?: RoleSlug;
};

/** A set of links that build Technical Library URLs. */
export function DocLinks({ items, columns = 3, className }: { items: DocLinkItem[]; columns?: 2 | 3 | 4; className?: string }) {
  return (
    <ul
      className={cx(
        "grid gap-px border border-line bg-line sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {items.map(({ label, description, ...query }) => (
        <li key={label} className="bg-white">
          <Link href={href.library(query)} className="group flex h-full min-h-20 flex-col justify-center p-5 hover:bg-panel">
            <span className="flex items-center justify-between gap-3 font-medium">
              {label}
              <ArrowRight aria-hidden className="size-4 shrink-0" />
            </span>
            {description && <span className="mt-1 text-sm text-muted">{description}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
