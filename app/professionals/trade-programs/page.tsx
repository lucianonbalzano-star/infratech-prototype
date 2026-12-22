import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { LunchAndLearnForm, TradeProgramForm } from "@/components/professionals/InquiryForms";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { courses, programs } from "@/content/professionals";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Trade Programs" };

const benefits = [
  { title: "Technical support", text: "Our Technical Customer Service team helps with installation questions, from mounting to wiring." },
  { title: "Complimentary design services", text: "Design support on your projects at no cost." },
  { title: "Product education", text: "Learn the range through AEC Daily courses, at your own pace or with your team." },
  { title: "A chance to be featured", text: "Standout projects can be featured in Visionaries, Infratech's showcase of partner work." },
  { title: "3-year warranty", text: "Every heater you install, specify, or sell is backed by a 3-year warranty." },
];

const programRows = [
  { program: "Preferred Installer", who: "Installers and electricians", join: "Complete a short course", get: programs[0].benefits },
  { program: "AIA CEU & Specifier", who: "Architects and designers", join: "Take the AIA course or book a Lunch & Learn", get: ["1 AIA LU/HSW credit"] },
  { program: "Preferred Builder", who: "Builders", join: "Apply", get: programs[1].benefits },
  { program: "Preferred Retailer", who: "Showrooms and retailers", join: "Complete a short course", get: programs[2].benefits },
];

export default function Page() {
  return (
    <ContentPage
      path="/professionals/trade-programs"
      eyebrow="Trade Program"
      title="A partner program built around your business."
      intro="For installers, integrators, architects and designers, builders, and showrooms that recommend electric outdoor heating."
      ctas={[
        { label: "Join the Trade Program", href: "#join" },
        { label: "Find your program", href: "#programs", variant: "secondary" },
      ]}
      closing="pro"
      sections={[
        {
          id: "benefits",
          title: "What every trade member gets",
          text: ["Infratech's Trade Program offers support on every project, whichever program you choose."],
          children: (
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="border border-line bg-white p-5">
                  <h3 className="h3">{benefit.title}</h3>
                  <p className="mt-3 text-sm">{benefit.text}</p>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "programs",
          title: "Programs",
          children: (
            <div className="overflow-x-auto border border-line bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-line">
                  <tr>
                    <th className="p-4 font-medium">Program</th>
                    <th className="p-4 font-medium">Who it&apos;s for</th>
                    <th className="p-4 font-medium">How to join</th>
                    <th className="p-4 font-medium">What you get</th>
                  </tr>
                </thead>
                <tbody>
                  {programRows.map((row) => (
                    <tr key={row.program} className="border-b border-line align-top last:border-0">
                      <td className="p-4 font-medium">{row.program}</td>
                      <td className="p-4">{row.who}</td>
                      <td className="p-4">{row.join}</td>
                      <td className="p-4">
                        <ul className="list-disc space-y-1 pl-4">
                          {row.get.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: "continuing-education",
          title: "Continuing education",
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
            </div>
          ),
        },
        {
          id: "lunch-and-learn",
          title: "Lunch & Learn",
          text: [
            "Bring Infratech to your studio for an hour. We'll walk your team through the essentials of infrared heating, mounting, and controls, then spend the rest of the session on the projects you're working on now. Lunch is on us for in-person sessions, and virtual sessions are available too.",
          ],
          children: (
            <div className="space-y-6">
              <ButtonLink href={href.lunchAndLearn()} variant="secondary">
                Request a Lunch &amp; Learn
              </ButtonLink>
              <div className="bg-white">
                <LunchAndLearnForm />
              </div>
            </div>
          ),
        },
        {
          id: "how-it-works",
          title: "How it works",
          children: (
            <ol className="grid gap-4 md:grid-cols-3">
              {[
                { step: "1", title: "Join the Trade Program", text: "Fill out a short form to become an Infratech trade member and start getting technical support, design services, and product education right away." },
                { step: "2", title: "Choose your program", text: "Pick the program that fits your work, then take its course or send an application. Installers and retailers complete a short course, builders apply, and designers can take the AIA course or book a Lunch & Learn." },
                { step: "3", title: "Start using your benefits", text: "Once you're in, you'll get your program's training, tools, and support, along with referrals, warranty upgrades, or co-marketing, depending on your program." },
              ].map((item) => (
                <li key={item.step} className="border border-line bg-white p-5">
                  <p className="text-sm text-muted">Step {item.step}</p>
                  <h3 className="h3 mt-2">{item.title}</h3>
                  <p className="mt-3 text-sm">{item.text}</p>
                </li>
              ))}
            </ol>
          ),
        },
        {
          id: "join",
          title: "Join the Trade Program",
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
