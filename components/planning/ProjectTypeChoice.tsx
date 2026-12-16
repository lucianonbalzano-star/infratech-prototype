"use client";

import { useState } from "react";
import { Building2, Home } from "lucide-react";
import { StartingChip } from "@/components/planning/StartingChip";
import { ButtonLink, cx } from "@/components/ui";
import { href } from "@/lib/routes";

const types = {
  home: {
    label: "For my home",
    text: "A patio, deck, pergola, or outdoor room.",
    heading: "Homeowner experience",
    note: "Set up your space, mark the activity zones, and place heaters around them.",
    help: { label: "Prefer to have us plan it for you?", href: href.freeHeatingPlan() },
  },
  commercial: {
    label: "For a commercial project",
    text: "A restaurant, hotel, venue, or club.",
    heading: "Commercial experience",
    note: "Plan seating zones, operating hours, and controls by zone for your venue.",
    help: { label: "Review the investment with our commercial team", href: href.roiReview() },
  },
} as const;

type Type = keyof typeof types;

/** The client asked for the home or commercial choice up front, as in the current configurator. */
export function ProjectTypeChoice() {
  const [type, setType] = useState<Type>("home");
  const current = types[type];
  return (
    <div>
      <h2 className="h3 mb-4">What are you planning?</h2>
      <div role="radiogroup" aria-label="What are you planning?" className="grid gap-4 md:grid-cols-2">
        {(Object.keys(types) as Type[]).map((key) => {
          const Icon = key === "home" ? Home : Building2;
          const selected = key === type;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setType(key)}
              className={cx(
                "flex items-start gap-4 border p-6 text-left",
                selected ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink",
              )}
            >
              <Icon aria-hidden className="mt-1 size-6 shrink-0" />
              <span>
                <span className="h3 block">{types[key].label}</span>
                <span className={cx("mt-1 block text-sm", selected ? "text-white" : "text-muted")}>{types[key].text}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-muted">{current.heading}</p>
            <p className="mt-1">{current.note}</p>
          </div>
          <ButtonLink href={current.help.href} variant="secondary" className="shrink-0">
            {current.help.label}
          </ButtonLink>
        </div>
        <StartingChip />
        <div className="flex min-h-[640px] items-center justify-center border-2 border-dashed border-muted bg-panel p-8 text-center">
          <p className="h3">Design Assist app embeds here · {current.heading}</p>
        </div>
      </div>
    </div>
  );
}
