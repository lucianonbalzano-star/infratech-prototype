import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { SupportForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Contact support" };

export default function Page() {
  return (
    <FormPage
      path="/support/contact"
      title="Contact support"
      intro="Tell us the model and what is happening so we can help the first time."
      gets={["Technical help for installation, wiring and controls", "Replacement part guidance", "Warranty questions answered"]}
      steps={["Choose your model and document", "Describe the issue", "Support replies with next steps"]}
      response="We reply within 1 business day."
    >
      <SupportForm />
    </FormPage>
  );
}
