import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { RoiForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Commercial ROI Review" };

export default function Page() {
  return (
    <FormPage
      path="/planning/commercial-roi-review"
      title="Commercial ROI Review"
      intro="Review what outdoor heating could mean for your seats, service nights and operation."
      gets={["A working session with our commercial team", "Coverage and zoning considerations for your venue", "A review of the investment using your numbers"]}
      steps={["Describe your venue", "Share how you operate today", "We review the numbers with you"]}
      response="We reply within 2 business days."
    >
      <RoiForm />
    </FormPage>
  );
}
