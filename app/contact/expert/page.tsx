import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { ExpertForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Talk to a heating expert" };

export default function Page() {
  return (
    <FormPage
      path="/contact/expert"
      title="Talk to a heating expert"
      intro="Ask about products, planning, or your project. A few lines are all we need to get started."
      gets={["A reply from the right person on our team", "Guidance on products, mounting and controls", "A referral to a dealer when helpful"]}
      steps={["Send your question", "We route it to the right person", "You get a reply with next steps"]}
      response="We reply within 1 business day."
    >
      <ExpertForm />
    </FormPage>
  );
}
