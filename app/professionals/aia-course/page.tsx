import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "AIA course" };

export default function Page() {
  return (
    <ContentPage
      path="/professionals/aia-course"
      eyebrow="AIA course"
      title="Designing with electric infrared heating."
      intro="A course for architects and designers on putting outdoor heating into the drawing set early."
      closing="pro"
      sections={[
        {
          title: "Course description",
          text: [
            "Covers how infrared heat works, comfort factors, mounting options, controls and coordination with electrical design.",
          ],
        },
        {
          title: "Learning objectives",
          children: (
            <ul className="list-disc space-y-2 pl-5">
              <li>Explain how infrared heating differs from heating the air.</li>
              <li>Select a mounting option for a given structure and exposure.</li>
              <li>Coordinate loads, zones and controls with the project team.</li>
              <li>Document heating clearly in drawings and specifications.</li>
            </ul>
          ),
        },
        {
          title: "Format and credits",
          children: (
            <p>
              60 minutes, in person or online, 1 AIA LU/HSW. <IllustrativeTag />
            </p>
          ),
        },
        {
          title: "Register",
          text: ["Registration runs through our Lunch & Learn request form."],
          children: <ButtonLink href={href.lunchAndLearn()}>Register</ButtonLink>,
        },
      ]}
    />
  );
}
