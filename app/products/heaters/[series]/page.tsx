import type { Metadata } from "next";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getProduct } from "@/content/products";
import { heaterSlugs } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => heaterSlugs.map((series) => ({ series }));

type Props = { params: Promise<{ series: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getProduct((await params).series)?.name };
}

export default async function Page({ params }: Props) {
  const { series } = await params;
  return <ProductDetail key={series} category="heaters" slug={series} />;
}
