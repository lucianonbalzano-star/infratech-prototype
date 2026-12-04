import type { Metadata } from "next";
import { Library } from "@/components/library/Library";

export const metadata: Metadata = { title: "Technical Library" };

export default function Page() {
  return <Library />;
}
