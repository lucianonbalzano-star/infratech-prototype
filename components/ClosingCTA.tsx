import { href } from "@/lib/routes";
import type { Cta } from "@/lib/types";
import { ButtonLink, Section } from "@/components/ui";

type Props = {
  code: string;
  variant?: "default" | "commercial" | "pro" | "support" | "legal";
  title?: string;
  text?: string;
  primary?: Cta;
  secondary?: Cta;
};

const variants = {
  default: {
    title: "Let's work out the right heat for your space.",
    text: "Share your project details, and we'll put together everything you need: a heat coverage map plus the right heaters, controls, and accessories.",
    primary: { label: "Request a complimentary heating plan", href: href.freeHeatingPlan() },
    secondary: { label: "Talk to a heating expert", href: href.expert() },
  },
  commercial: {
    title: "Let's work out the right heat for your venue.",
    text: "Tell us about your seating, your busiest nights, and the evenings you'd like back. Our commercial team will help you plan the heat coverage and the investment.",
    primary: { label: "Talk to our commercial team", href: href.expert({ audience: "commercial" }) },
    secondary: { label: "Review the investment", href: href.roiReview() },
  },
  pro: {
    title: "Specify the right heat for your next project.",
    text: "Bring us drawings, dimensions, or an early idea. We can help with placement, controls, and documentation.",
    primary: { label: "Talk to our heating experts", href: href.expert({ audience: "trade" }) },
    secondary: { label: "Start a project with Design Assist", href: href.designAssist() },
  },
  support: {
    title: "Still need help?",
    text: "Our support team can walk you through your model, your warranty, or a repair.",
    primary: { label: "Contact support", href: href.contactSupport() },
    secondary: { label: "Browse common questions", href: href.faq() },
  },
  legal: {
    title: "Questions about your information?",
    text: "Our team is happy to explain how we collect, use, and protect your details.",
    primary: { label: "Contact us", href: href.expert() },
    secondary: undefined,
  },
} as const;

export function ClosingCTA({ code, variant = "default", title, text, primary, secondary }: Props) {
  const base = variants[variant];
  const first = primary ?? base.primary;
  const second: Cta | undefined = secondary ?? base.secondary;
  return (
    <Section code={code} name="Closing CTA" tone="panel">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h2">{title ?? base.title}</h2>
          <p className="mt-3 text-muted">{text ?? base.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <ButtonLink href={first.href}>{first.label}</ButtonLink>
          {second && (
            <ButtonLink href={second.href} variant="secondary">
              {second.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </Section>
  );
}
