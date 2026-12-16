import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section, cx } from "@/components/ui";
import { href, type ControlSlug } from "@/lib/routes";

const features = ["Dimming", "Timing", "Groups / zones", "Smart control", "Integration (0–10V)"] as const;
type Feature = (typeof features)[number];

const primary: {
  question: string;
  name: string;
  tagline: string;
  slug: ControlSlug;
  has: Feature[];
  note: string;
  recommended?: boolean;
}[] = [
  {
    question: "Already have a home management system with 0–10V input?",
    name: "Home Management",
    tagline: "Use the automation system you already have.",
    slug: "home-management-systems",
    has: ["Dimming", "Timing", "Groups / zones", "Smart control", "Integration (0–10V)"],
    note: "Works with platforms such as Lutron, Crestron, and Control4.",
  },
  {
    question: "Want smart dimming, timing, and zones from your phone?",
    name: "Universal",
    tagline: "Smart dimming with app control.",
    slug: "universal-control-packages",
    has: ["Dimming", "Timing", "Groups / zones", "Smart control", "Integration (0–10V)"],
    note: "Ideal for most projects. Works with any 120V dimmer.",
    recommended: true,
  },
  {
    question: "Prefer manual dials for several zones?",
    name: "Solid State Relay",
    tagline: "Manual multi-zone dial control.",
    slug: "solid-state-control-packages",
    has: ["Dimming", "Timing", "Groups / zones"],
    note: "Simple, reliable, manual control.",
  },
];

/**
 * Client direction: answer "how much do you want to control?" and steer people to
 * Universal or above. Based on the comparison chart the client shared (Dec 15).
 */
export function ControlChooser() {
  return (
    <Section code="S02b" name="Which control do I need?" note="feature list to confirm" tone="panel">
      <SectionHeader
        title="Which control do I need?"
        text="Start with how much you want to control: on and off, heat levels, schedules, zones, or your smart home. Most projects choose Universal or above."
      />
      <ul className="grid gap-6 lg:grid-cols-3">
        {primary.map((item) => (
          <li
            key={item.slug}
            className={cx("relative flex flex-col border bg-white p-6", item.recommended ? "border-2 border-ink" : "border-line")}
          >
            {item.recommended && (
              <span className="absolute -top-3 left-6 bg-ink px-3 py-1 text-xs font-medium text-white">Recommended for most projects</span>
            )}
            <p className="text-sm text-muted">{item.question}</p>
            <ImagePlaceholder label={`Image: ${item.name} panel and interface`} className="mt-4" />
            <h3 className="h3 mt-4">{item.name}</h3>
            <p className="mt-1 font-medium">{item.tagline}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {features.map((feature) => {
                const yes = item.has.includes(feature);
                return (
                  <li key={feature} className={cx("flex items-center gap-2", !yes && "text-muted")}>
                    {yes ? <Check aria-hidden className="size-4" /> : <Minus aria-hidden className="size-4" />}
                    <span>
                      {feature}
                      <span className="sr-only">{yes ? ": included" : ": not included"}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 flex-1 border-t border-line pt-4 text-sm text-muted">{item.note}</p>
            <ButtonLink href={href.control(item.slug)} variant={item.recommended ? "primary" : "secondary"} className="mt-6">
              Explore {item.name}
            </ButtonLink>
          </li>
        ))}
      </ul>

      <h3 className="h3 mb-4 mt-12 flex items-center gap-3">
        Other options <IllustrativeTag />
      </h3>
      <ul className="grid gap-6 md:grid-cols-2">
        <li className="border border-line bg-white p-6">
          <p className="font-medium">Contactor Panel</p>
          <p className="mt-1 text-sm text-muted">Smart on and off with app control, timing, and zones. No dimming.</p>
        </li>
        <li className="border border-line bg-white p-6">
          <Link href={href.control("value-controls")} className="font-medium underline underline-offset-4">
            Value Controls
          </Link>
          <p className="mt-1 text-sm text-muted">Basic manual control. Does not provide dimming, timing, zones, or smart control.</p>
        </li>
      </ul>
    </Section>
  );
}
