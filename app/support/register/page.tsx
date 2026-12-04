import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { RegisterForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Warranty & registration" };

export default function Page() {
  return (
    <FormPage
      path="/support/register"
      title="Warranty & registration"
      intro="Register your heater so your product and installation details are on record."
      gets={["Your registration on file", "Faster support when you need it", "A record for warranty questions"]}
      steps={["Find the serial number", "Add purchase and installer details", "Send your registration"]}
      response="Confirmation arrives within 2 business days."
    >
      <RegisterForm />
    </FormPage>
  );
}
