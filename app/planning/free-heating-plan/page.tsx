import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { FreeHeatingPlanForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Free Heating Plan" };

export default function Page() {
  return (
    <FormPage
      path="/planning/free-heating-plan"
      title="Free heating plan"
      intro="Tell us about the area you'd like to heat, and our team will design a heating layout with you."
      gets={["A suggested heater series, capacity, and mounting height", "A layout to discuss with your installer", "Control options for your zones"]}
      steps={["Describe the area", "Share your project details", "Get your layout from our team"]}
      response="We reply within 2 business days."
    >
      <FreeHeatingPlanForm />
    </FormPage>
  );
}
