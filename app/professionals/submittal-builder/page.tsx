import type { Metadata } from "next";
import { FormPage } from "@/components/forms/FormPage";
import { SubmittalBuilderForm } from "@/components/forms/Forms";

export const metadata: Metadata = { title: "Submittal Builder" };

export default function Page() {
  return (
    <FormPage
      path="/professionals/submittal-builder"
      title="Submittal Builder"
      intro="Put together a submittal package for your project: choose the heaters and controls, pick the documents, and download one package for the owner and contractor."
      gets={[
        "3-part specifications, spec sheets and drawings for each selected model",
        "BIM, CAD and Revit files in the same package",
        "A saved project you can update for the next submittal",
      ]}
      steps={["Choose products", "Pick documents", "Add the project and your email"]}
      response="The package is ready right away."
    >
      <SubmittalBuilderForm />
    </FormPage>
  );
}
