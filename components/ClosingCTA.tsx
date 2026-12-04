import { href } from "@/lib/routes";
import type { Cta } from "@/lib/types";
import { ButtonLink, Section } from "@/components/ui";

type Props = {
  code: string;
  variant?: "default" | "commercial" | "pro";
  title?: string;
  text?: string;
  primary?: Cta;
  secondary?: Cta;
};

const variants = {
  default: {
    title: "Let's work out the right heat for your space.",
    text: "You can start with a few details. You don't need to choose a heater or know your electrical requirements first.",
    primary: { label: "Request a free heating plan", href: href.freeHeatingPlan() },
    secondary: { label: "Talk to our team", href: href.expert() },
  },
  commercial: {
    title: "Let's work out the right heat for your venue.",
    text: "Tell us how your outdoor space runs today. Our commercial team will help you plan coverage and review the investment.",
    primary: { label: "Talk to our commercial team", href: href.expert({ audience: "commercial" }) },
    secondary: { label: "Review the investment", href: href.roiReview() },
  },
  pro: {
    title: "Specify the right heat for your next project.",
    text: "Bring us drawings, dimensions, or an early idea. We can help with placement, controls, and documentation.",
    primary: { label: "Talk to our team", href: href.expert({ audience: "trade" }) },
    secondary: { label: "Start your specification", href: href.designAssist() },
  },
} as const;

export function ClosingCTA({ code, variant = "default", title, text, primary, secondary }: Props) {
  const base = variants[variant];
  const first = primary ?? base.primary;
  const second = secondary ?? base.secondary;
  return (
    <Section code={code} name="Closing CTA" tone="panel">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h2">{title ?? base.title}</h2>
          <p className="mt-3 text-muted">{text ?? base.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <ButtonLink href={first.href}>{first.label}</ButtonLink>
          <ButtonLink href={second.href} variant="secondary">
            {second.label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
