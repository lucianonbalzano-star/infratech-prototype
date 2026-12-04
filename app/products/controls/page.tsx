import type { Metadata } from "next";
import { ProductListing } from "@/components/products/ProductListing";

export const metadata: Metadata = { title: "Controls" };

export default function Page() {
  return <ProductListing category="controls" />;
}
