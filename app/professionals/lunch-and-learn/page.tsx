import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { LunchAndLearnForm } from "@/components/professionals/InquiryForms";
import { IllustrativeTag } from "@/components/ui";

export const metadata: Metadata = { title: "Lunch & Learn" };

export default function Page() {
  return (
    <ContentPage
      path="/professionals/lunch-and-learn"
      eyebrow="Lunch & Learn"
      title="Bring heating into your studio conversation."
      intro="A working session for your team, with time for questions about current projects."
      closing="pro"
      sections={[
        {
          title: "What to expect",
          text: ["A short presentation on infrared heating, mounting and controls, followed by project questions."],
          children: (
            <p>
              Sessions run about 60 minutes. <IllustrativeTag />
            </p>
          ),
        },
        {
          title: "Who it's for",
          text: ["Architecture and design studios, builders, integrators and dealer teams."],
        },
        {
          title: "Request a session",
          children: (
            <div className="bg-white">
              <LunchAndLearnForm />
            </div>
          ),
        },
      ]}
    />
  );
}
