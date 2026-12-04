import type { Metadata } from "next";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getProduct } from "@/content/products";
import { controlSlugs } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => controlSlugs.map((control) => ({ control }));

type Props = { params: Promise<{ control: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getProduct((await params).control)?.name };
}

export default async function Page({ params }: Props) {
  const { control } = await params;
  return <ProductDetail key={control} category="controls" slug={control} />;
}
