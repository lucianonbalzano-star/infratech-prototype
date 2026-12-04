import type { Metadata } from "next";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getProduct } from "@/content/products";
import { automotiveSlugs } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => automotiveSlugs.map((product) => ({ product }));

type Props = { params: Promise<{ product: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getProduct((await params).product)?.name };
}

export default async function Page({ params }: Props) {
  const { product } = await params;
  return <ProductDetail key={product} category="automotive" slug={product} />;
}
