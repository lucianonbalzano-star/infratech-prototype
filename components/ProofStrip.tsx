import { IllustrativeTag, cx } from "@/components/ui";

export const defaultProof = ["Hand-built in the USA", "Residential & commercial applications", "3-year warranty"];

export function ProofStrip({ items = defaultProof, className }: { items?: string[]; className?: string }) {
  return (
    <ul className={cx("flex flex-col gap-2 text-sm font-medium sm:flex-row sm:flex-wrap sm:gap-x-8", className)}>
      {items.slice(0, 3).map((item) => (
        <li key={item}>
          {item} {/\d/.test(item) && <IllustrativeTag />}
        </li>
      ))}
    </ul>
  );
}
