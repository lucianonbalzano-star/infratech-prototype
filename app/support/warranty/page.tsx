import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Warranty" };

export default function Page() {
  return (
    <ContentPage
      path="/support/warranty"
      eyebrow="Warranty"
      title="Backed by a 3-year warranty."
      intro="Every heater carries a limited warranty against defects in materials and workmanship."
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
          title: "Making a claim",
          text: ["Tell us the model and serial number, and what is happening. Our support team confirms the next steps with you."],
          children: <ButtonLink href={href.contactSupport()}>Contact support</ButtonLink>,
        },
        {
          title: "Register your heater",
          text: ["Registration keeps your product and installation details on record, which speeds up any warranty question."],
          children: <ButtonLink href={href.register()}>Register your heater</ButtonLink>,
        },
      ]}
    />
  );
}
