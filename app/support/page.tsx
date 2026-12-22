import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { SupportForm } from "@/components/forms/Forms";
import { ButtonLink } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Technical support" };

const channels = [
  { label: "Common questions", text: "Quick answers by topic.", href: href.faq() },
  { label: "Warranty", text: "Coverage, terms and claims.", href: href.warranty() },
  { label: "Technical Library", text: "Guides, diagrams, and technical documents.", href: href.library() },
];

export default function Page() {
  return (
    <ContentPage
      path="/support"
      title="The team that built your heater, here to help."
      intro="Technical help, repairs, replacement parts, and the people who can answer your questions."
      ctas={[{ label: "Register your heater", href: href.register() }]}
      closing="support"
      sections={[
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
          title: "Contact support",
          text: ["Technical help for installation, wiring and controls. We reply within 1 business day."],
          children: (
            <div className="bg-white">
              <SupportForm />
            </div>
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
