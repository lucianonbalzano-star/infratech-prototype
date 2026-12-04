import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { courses } from "@/content/professionals";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Continuing Education" };

export default function Page() {
  return (
    <ContentPage
      path="/professionals/continuing-education"
      eyebrow="Education"
      title="Learn to plan outdoor heating well."
      intro="Courses and sessions for the people who design, install and recommend electric outdoor heating."
      closing="pro"
      sections={[
        {
          title: "What we offer",
          text: [
            "Structured courses, studio sessions and installer training covering infrared basics, placement, mounting and controls.",
          ],
        },
        {
          title: "Course list",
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
          title: "Credits",
          text: ["Credit hours and approvals are placeholders until each course is registered and verified."],
        },
        {
          title: "Take the next step",
          children: (
            <div className="flex flex-col items-start gap-3 sm:flex-row">
              <ButtonLink href={href.aiaCourse()}>AIA course</ButtonLink>
              <ButtonLink href={href.lunchAndLearn()} variant="secondary">
                Lunch & Learn
              </ButtonLink>
            </div>
          ),
        },
      ]}
    />
  );
}
