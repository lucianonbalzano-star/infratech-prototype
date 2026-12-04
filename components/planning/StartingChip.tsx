"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { X } from "lucide-react";
import { IllustrativeTag } from "@/components/ui";
import { getProduct, products } from "@/content/products";
import { formatWatts } from "@/lib/format";
import { useUrlState } from "@/lib/useUrlState";

const wattages = ["1500", "2000", "3000", "4000", "6000"];

function Chip() {
  useSearchParams();
  const allowed = useMemo(() => ({ series: products.map((p) => p.slug), watts: wattages }), []);
  const [values, setValues] = useUrlState(allowed);
  const product = getProduct(values.series?.[0] ?? "");
  if (!product) return null;
  const watts = values.watts?.[0];
  return (
    <p className="mb-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => setValues({})}
        aria-label={`Remove starting product ${product.name}`}
        className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1 text-sm font-medium"
      >
        Starting with: {product.name}
        {watts && `, ${formatWatts(Number(watts))}`}
        <X aria-hidden className="size-3.5" />
      </button>
      {watts && <IllustrativeTag />}
    </p>
  );
}

export function StartingChip() {
  return (
    <Suspense fallback={null}>
      <Chip />
    </Suspense>
  );
}
