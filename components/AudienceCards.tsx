import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AudienceCards({ cards }: { cards: { title: string; text: string; href: string }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {cards.map((card, index) => (
        <li key={card.title}>
          <Link href={card.href} className="group flex h-full flex-col border border-line p-5 hover:border-ink">
            <span className="flex items-start justify-between text-sm text-muted">
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <ArrowUpRight aria-hidden className="size-4 text-ink" />
            </span>
            <h3 className="h3 mt-4 underline-offset-4 group-hover:underline">{card.title}</h3>
            <p className="mt-3 max-w-xs text-sm text-muted">{card.text}</p>
          </Link>
        </li>
      ))}
    </ol>
  );
}
