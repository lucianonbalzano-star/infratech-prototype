import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "About Infratech" };

const factoryFacts = [
  { title: "Hand-built in the USA", text: "Every heater is assembled by hand in our own factory, not sourced from overseas production lines." },
  { title: "Tested before it ships", text: "Each unit is powered up and checked for output and finish before it leaves the floor." },
  { title: "Custom at any scale", text: "Building in-house makes custom finishes, lengths, and project requirements practical." },
  { title: "Engineering under one roof", text: "Design, fabrication, assembly, and support sit side by side, so feedback reaches the next build fast." },
];

const factorySteps = [
  { step: "01", title: "Engineer", text: "Profiles, elements, and controls are designed and specified in-house." },
  { step: "02", title: "Fabricate", text: "Housings and reflectors are cut, formed, and finished on site." },
  { step: "03", title: "Assemble by hand", text: "Technicians build each heater and fit the element, wiring, and finish." },
  { step: "04", title: "Test and ship", text: "Every unit is tested, inspected, labeled, and packed for its project." },
];

const roles = ["Assembly technician", "Electrical engineer", "Customer support specialist"];

export default function Page() {
  return (
    <ContentPage
      path="/about"
      eyebrow="About Infratech"
      title="More of life, outside. Hand-built in the USA."
      intro="For over 50 years, we've designed and hand-built electric outdoor heating in our own American factory, so the best moments outside can last a little longer."
      ctas={[
        { label: "Inside our factory", href: href.about("our-factory") },
        { label: "Careers", href: href.about("careers"), variant: "secondary" },
      ]}
      sections={[
        {
          id: "our-factory",
          title: "Our factory: proudly hand-built in the USA",
          text: [
            "Every Infratech heater is engineered, built, and tested in our own factory in the USA. The people who assemble each heater are steps away from the engineers who design it and the team who supports it after installation.",
          ],
          children: (
            <div className="space-y-10">
              <ImagePlaceholder label="Image: wide shot of the Infratech factory floor, heaters on the assembly line" className="aspect-video" />
              <ul className="grid gap-6 sm:grid-cols-2">
                {factoryFacts.map((fact) => (
                  <li key={fact.title} className="border-t border-line pt-4">
                    <p className="font-semibold">{fact.title}</p>
                    <p className="mt-1 text-sm text-muted">{fact.text}</p>
                  </li>
                ))}
              </ul>
              <div>
                <p className="h3">How a heater is made</p>
                <ol className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {factorySteps.map((item) => (
                    <li key={item.step}>
                      <ImagePlaceholder label={`Image: ${item.title.toLowerCase()} step`} className="aspect-square" />
                      <p className="mt-3 text-sm text-muted">{item.step}</p>
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                {[
                  ["50+", "years building heaters"],
                  ["100%", "of heaters tested before shipping"],
                  ["1", "factory, in the USA"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="h2">{value}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
                      {label} <IllustrativeTag />
                    </p>
                  </div>
                ))}
              </div>
              <ImagePlaceholder label="Video still: factory tour, 2:30" className="aspect-video" />
            </div>
          ),
        },
        {
          title: "What we're here for",
          text: [
            "A dinner that runs long, a terrace full of guests, a work bay with the door open. We make electric outdoor heating for the places where people want to stay.",
            "Heating is our craft. We engineer for performance, build by hand, and customize at any scale, from one patio to an entire venue.",
          ],
        },
        {
          title: "Heritage",
          text: ["Decades of heating engineering inform every profile, element, and control we offer."],
          children: (
            <p className="h3">
              50+ years of heating engineering <IllustrativeTag />
            </p>
          ),
        },
        {
          title: "The people behind the products",
          text: ["Our engineers, builders, and support staff answer questions about real installations. What they learn shapes every product we make next."],
          children: <ImagePlaceholder label="Image: Infratech team on the factory floor" className="aspect-video" />,
        },
        {
          id: "careers",
          title: "Careers",
          text: [
            "Join the team that builds Infratech heaters. We hire across the factory floor, engineering, and customer support.",
          ],
          children: (
            <div className="space-y-4">
              <ul className="divide-y divide-line border-y border-line">
                {roles.map((role) => (
                  <li key={role} className="flex flex-wrap items-center justify-between gap-2 py-4">
                    <span className="font-semibold">{role}</span>
                    <span className="flex items-center gap-2 text-sm text-muted">
                      Full time · USA factory <IllustrativeTag />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">Open roles and how to apply will be listed here.</p>
            </div>
          ),
        },
      ]}
    />
  );
}
