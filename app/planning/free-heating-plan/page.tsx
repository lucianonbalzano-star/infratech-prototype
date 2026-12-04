import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { FreeHeatingPlanForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Free Heating Plan" };

export default function Page() {
  return (
    <FormPage
      path="/planning/free-heating-plan"
      title="Free Heating Plan"
      intro="Tell us about your space and our team will design a heating layout with you."
      gets={["Suggested heater series, capacity and mounting", "A layout to discuss with your installer", "Control options for your zones"]}
      steps={["Describe your space", "Tell us about the project", "We follow up with a layout"]}
      response="We reply within 2 business days."
    >
      <FreeHeatingPlanForm />
    </FormPage>
  );
}
