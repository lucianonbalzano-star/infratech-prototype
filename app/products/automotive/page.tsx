import type { Metadata } from "next";
import { ProductListing } from "@/components/products/ProductListing";

export const metadata: Metadata = { title: "Automotive" };

export default function Page() {
  return <ProductListing category="automotive" />;
}
