import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { FreeHeatingPlanForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Request a complimentary heating plan" };

export default function Page() {
  return (
    <FormPage
      path="/planning/free-heating-plan"
      title="Request a complimentary heating plan"
      intro="Share the dimensions of the area you'd like to heat, and our team will plan the heating layout for you."
      gets={["A heat coverage map and layout plan", "Suggested heater series, capacity, and mounting configurations", "Control options"]}
      steps={["Provide dimensions for your space", "Share your project details", "Get a heating layout from our team"]}
      response="We reply within 2 business days."
    >
      <FreeHeatingPlanForm />
    </FormPage>
  );
}
