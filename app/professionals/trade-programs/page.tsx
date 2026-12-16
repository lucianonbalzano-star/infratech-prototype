import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { LunchAndLearnForm, TradeProgramForm } from "@/components/professionals/InquiryForms";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { courses, programs } from "@/content/professionals";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Trade Programs" };

export default function Page() {
  return (
    <ContentPage
      path="/professionals/trade-programs"
      eyebrow="Guidance & education"
      title="Grow your business with Infratech."
      intro="Programs, courses and sessions for installers, builders, designers and retailers who recommend electric outdoor heating."
      closing="pro"
      sections={[
        {
          id: "programs",
          title: "Programs",
          children: (
            <ul className="grid gap-4 md:grid-cols-3">
              {programs.map((program) => (
                <li key={program.name} className="border border-line bg-white p-5">
                  <h3 className="h3">{program.name}</h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                    {program.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "continuing-education",
          title: "Continuing education",
          text: [
            "Structured courses, studio sessions and installer training covering infrared basics, placement, mounting and controls.",
            "Credit hours and approvals are placeholders until each course is registered and verified.",
          ],
          children: (
            <ul className="border-t border-line">
              {courses.map((course) => (
                <li key={course.title} className="border-b border-line py-4">
                  <h3 className="font-medium">{course.title}</h3>
                  <p className="text-sm text-muted">
                    {course.audience} · {course.credit} <IllustrativeTag />
                  </p>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "aia-course",
          title: "AIA course",
          text: [
            "For architects and designers: how infrared heat works, comfort factors, mounting options, controls and coordination with electrical design.",
          ],
          children: (
            <div className="space-y-4">
              <ul className="list-disc space-y-2 pl-5">
                <li>Explain how infrared heating differs from heating the air.</li>
                <li>Select a mounting option for a given structure and exposure.</li>
                <li>Coordinate loads, zones and controls with the project team.</li>
                <li>Document heating clearly in drawings and specifications.</li>
              </ul>
              <p>
                60 minutes, in person or online, 1 AIA LU/HSW. <IllustrativeTag />
              </p>
              <ButtonLink href={href.lunchAndLearn()}>Register</ButtonLink>
            </div>
          ),
        },
        {
          id: "lunch-and-learn",
          title: "Lunch & Learn",
          text: [
            "A working session for your team: we cover the essentials of infrared heating, mounting and controls, then spend the rest of the hour on whatever your team is working on.",
            "Sessions run about 60 minutes, in person or virtual. Best for architecture and design studios, builders, integrators and dealer teams.",
          ],
          children: (
            <div className="bg-white">
              <LunchAndLearnForm />
            </div>
          ),
        },
        {
          title: "How it works",
          text: ["Send an inquiry, talk with our team about your business, then agree on training and next steps."],
        },
        {
          title: "Program inquiry",
          children: (
            <div className="bg-white">
              <TradeProgramForm />
            </div>
          ),
        },
      ]}
    />
  );
}
