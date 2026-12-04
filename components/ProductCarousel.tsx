import { selectProducts } from "@/content/products";
import type { ProductCategory } from "@/lib/types";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";

export function ProductCarousel({
  eyebrow,
  title,
  text,
  ids,
  category,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  ids?: readonly string[];
  category?: ProductCategory;
}) {
  const items = selectProducts({ ids, category });
  return (
    <>
      <SectionHeader eyebrow={eyebrow} title={title} text={text} />
      <Carousel label={title}>
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </Carousel>
    </>
  );
}
