import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { ExpertForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Talk to an expert" };

export default function Page() {
  return (
    <FormPage
      path="/contact/expert"
      title="Talk to an expert"
      intro="Ask about products, planning or your project. A short message is enough to start."
      gets={["A reply from the team that fits your needs", "Guidance on products, mounting and controls", "A referral to a dealer when helpful"]}
      steps={["Send your question", "We route it to the right person", "You get a reply with next steps"]}
      response="We reply within 1 business day."
    >
      <ExpertForm />
    </FormPage>
  );
}
