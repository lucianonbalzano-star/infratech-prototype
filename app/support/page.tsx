import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Support & Warranty" };

const channels = [
  { label: "Common questions", text: "Quick answers by topic.", href: href.faq() },
  { label: "Contact support", text: "Technical help for your model.", href: href.contactSupport() },
  { label: "Technical Library", text: "Guides, diagrams, and warranty documents.", href: href.library() },
];

export default function Page() {
  return (
    <ContentPage
      path="/support"
      title="The team that built your heater, here to help."
      intro="Warranty information, repairs, replacement parts, and the people who can help."
      ctas={[{ label: "Register your heater", href: href.register() }]}
      closing="support"
      sections={[
        {
          title: "Warranty coverage",
          text: [
            "Heaters carry a limited warranty against defects in materials and workmanship. You'll find the full terms, exclusions, and claim process in the warranty document.",
          ],
          children: (
            <>
              <p className="h3">
                3-year warranty <IllustrativeTag />
              </p>
              <ButtonLink href={href.library({ type: "warranty" })} variant="secondary">
                Read the warranty document
              </ButtonLink>
            </>
          ),
        },
        {
          title: "Repairs and replacement parts",
          text: [
            "Tell us the model and serial number. Our support team confirms the right element or part and how to have it fitted by a qualified installer.",
          ],
        },
        {
          title: "Support channels",
          children: (
            <ul className="grid gap-4 sm:grid-cols-3">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <Link href={channel.href} className="group block h-full border border-line bg-white p-4 hover:border-ink">
                    <span className="block font-medium underline-offset-4 group-hover:underline">{channel.label}</span>
                    <span className="mt-1 block text-sm text-muted">{channel.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "Register your heater",
          text: ["Registration keeps your product and installation details on record."],
          children: <ButtonLink href={href.register()}>Register your heater</ButtonLink>,
        },
      ]}
    />
  );
}
