"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Faq } from "@/lib/types";

export function FAQAccordion({ items }: { items: Faq[] }) {
  const id = useId();
  // Keyed by question so a filtered list never opens the wrong item.
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="border-t border-line">
      {items.map((item, index) => {
        const expanded = open === item.q;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-q${index}`}
                aria-expanded={expanded}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpen(expanded ? null : item.q)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium"
              >
                {item.q}
                {expanded ? <Minus aria-hidden className="size-4 shrink-0" /> : <Plus aria-hidden className="size-4 shrink-0" />}
              </button>
            </h3>
            <div id={`${id}-a${index}`} role="region" aria-labelledby={`${id}-q${index}`} hidden={!expanded} className="pb-5 pr-8 text-muted">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
