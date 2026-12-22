import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { TradeProgramForm } from "@/components/professionals/InquiryForms";
import { ImagePlaceholder } from "@/components/ui";

export const metadata: Metadata = { title: "Trade Programs" };

const benefits = [
  { title: "Technical support", text: "Our Technical Customer Service team helps with installation questions, from mounting to wiring." },
  { title: "Complimentary design services", text: "Design support on your projects at no cost." },
  { title: "Product education", text: "Learn the range through AEC Daily courses, at your own pace or with your team." },
  { title: "A chance to be featured", text: "Standout projects can be featured in Visionaries, Infratech's showcase of partner work." },
  { title: "3-year warranty", text: "Every heater you install, specify, or sell is backed by a 3-year warranty." },
];

const programRows = [
  {
    program: "Preferred Installer",
    who: "Licensed electrical contractors, plus low-voltage and smart home integrators",
    join: "Have one person at your company pass the free Pro Installer course with a score of 80% or higher, online or in person.",
    get: "Branded Milwaukee Packout tray, 4th year of warranty, directory listing, and partner referrals.",
  },
  {
    program: "AIA CEU & Specifier",
    who: "Architects, landscape architects, and interior and outdoor designers",
    join: "Take the self-paced course on AEC Daily or request a Lunch & Learn.",
    get: "Free AIA credit (1 LU/HSW), CAD and Revit library, design support, and complimentary design plans.",
  },
  {
    program: "Preferred Builder",
    who: "Custom, regional, and national home builders",
    join: "Apply online, and our sales team will match you with the right tier.",
    get: "Preferred pricing, first-project welcome deal, co-marketing, and a dedicated account manager.",
  },
  {
    program: "Preferred Retailer",
    who: "Showrooms and dealers in outdoor living, hearth, patio, spa, and landscape",
    join: "Have two people per location complete the Preferred Retailer course online.",
    get: "Showroom display kit, 4th year of warranty, priority lead routing, and early product access.",
  },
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
            <ul className="grid gap-3">
              {programRows.map((row) => (
                <li key={row.program}>
                  <details className="group border border-line bg-white">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                      <span>
                        <span className="block font-medium">{row.program}</span>
                        <span className="mt-1 block text-sm text-muted">{row.who}</span>
                      </span>
                      <span aria-hidden className="text-xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="grid gap-4 border-t border-line p-5 sm:grid-cols-2">
                      <div>
                        <p className="text-sm font-medium">How to join</p>
                        <p className="mt-1 text-sm text-muted">{row.join}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">What you get</p>
                        <p className="mt-1 text-sm text-muted">{row.get}</p>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "lunch-and-learn",
          title: "Lunch & Learn",
          text: [
            "Bring Infratech to your studio for an hour. We'll walk your team through the essentials of infrared heating, mounting, and controls, then spend the rest of the session on the projects you're working on now. Lunch is on us for in-person sessions, and virtual sessions are available too.",
          ],
          children: <ImagePlaceholder label="Image: Lunch & Learn session in a studio" className="aspect-[16/9]" />,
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
