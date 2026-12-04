import { getMounting } from "@/content/mounting";
import type { Product } from "@/lib/types";
import { formatRange } from "@/lib/format";
import { ButtonLink, IllustrativeTag, ImagePlaceholder } from "@/components/ui";

export function ProductCard({ product, headingLevel: Heading = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="flex h-full flex-col border border-line p-4 md:p-5">
      <ImagePlaceholder label={`Image: ${product.name} product view`} />
      <p className="mt-5 text-sm font-medium text-muted">{product.label}</p>
      <Heading className="h3 mt-1">{product.name}</Heading>
      <p className="mt-2 text-sm text-muted">{product.summary}</p>
      {product.mounts.length > 0 && (
        <ul aria-label="Mounting options" className="mt-3 flex flex-wrap gap-1.5">
          {product.mounts.map((mount) => (
            <li key={mount} className="border border-line px-2 py-0.5 text-[12px] leading-4">
              {mount === "coastal-marine" ? "Marine UpGrade" : getMounting(mount).trade}
            </li>
          ))}
        </ul>
      )}
      {product.wattages.length > 0 && (
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          {formatRange(product.wattages)} <IllustrativeTag />
        </p>
      )}
      <div className="mt-auto pt-5">
        <ButtonLink href={product.href} variant="secondary">
          Explore {product.name}
        </ButtonLink>
      </div>
    </article>
  );
}
