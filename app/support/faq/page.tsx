import type { Metadata } from "next";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { FaqBrowser } from "@/components/resources/FaqBrowser";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Common questions" };

export default function Page() {
  return (
    <>
      <PageHero
        variant="simple"
        breadcrumbPath="/support/faq"
        title="Common questions"
        body={<p>Practical answers about choosing, installing, controlling, and servicing your heater.</p>}
      />
      <FaqBrowser />
      <ClosingCTA
        code="S03"
        title="Still have a question?"
        text="Send us your model number and question, or tell us about your project."
        primary={{ label: "Contact support", href: href.contactSupport() }}
        secondary={{ label: "Talk to a heating expert", href: href.expert() }}
      />
    </>
  );
}
