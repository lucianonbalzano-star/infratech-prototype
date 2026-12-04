import type { Metadata } from "next";
import { ProductListing } from "@/components/products/ProductListing";

export const metadata: Metadata = { title: "Heaters" };

export default function Page() {
  return <ProductListing category="heaters" />;
}
