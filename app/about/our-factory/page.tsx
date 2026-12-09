import type { Metadata } from "next";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Our factory" };

/** Follow a heater across the floor. */
const floorSteps = [
  {
    step: "01",
    title: "Engineer",
    text: "Every heater starts with our own engineers, who design the elements, housings, and controls in-house, then refine them with the people who build them.",
  },
  {
    step: "02",
    title: "Fabricate",
    text: "Housings and reflectors are cut, formed, and finished on our floor in Southern California. No part is shipped in from overseas.",
  },
  {
    step: "03",
    title: "Assemble",
    text: "Elements, reflectors, and wiring come together by hand at the assembly line, each heater built by people who know it inside out.",
  },
  {
    step: "04",
    title: "Wire the controls",
    text: "As a UL 508 Listed control manufacturer, we build and wire our own control panels, from a single switch to a full multi-zone system.",
  },
  {
    step: "05",
    title: "Test and inspect",
    text: "Each heater is powered up and checked by a person whose job is to check it, before it leaves the floor for your project.",
  },
];

/** Invented for the prototype: replace with real team members and their consent. */
const people = [
  {
    name: "Maria",
    role: "Assembly lead",
    years: "18 years",
    text: "Maria runs the assembly line and knows every heater we make by feel. Nothing moves to testing until the wiring is clean and the finish is right.",
  },
  {
    name: "David",
    role: "Controls engineer",
    years: "9 years",
    text: "David designs the control panels that turn a row of heaters into one system. He works with architects and installers to make each custom layout simple to run.",
  },
  {
    name: "Luis",
    role: "Quality inspector",
    years: "12 years",
    text: "Luis tests heaters before they ship. If a unit doesn't meet his standard, it goes back down the line.",
  },
];

const certified = [
  { title: "UL 508 Listed controls", text: "We are a UL 508 Listed control manufacturer, so our controls are built to a recognized industrial safety standard." },
  { title: "93% energy efficiency", text: "Electric infrared heat sends its energy to people and surfaces instead of the air, with zero negative emissions." },
  { title: "Three-year warranty", text: "Every heater carries what we believe is the industry's most extensive three-year warranty." },
  { title: "Parts never discontinued", text: "Replacement parts for Infratech heaters stay available, so a heater installed today can be serviced for years to come." },
];

const planet = [
  "Zero negative emissions from electric infrared heat",
  "Recyclable parts and packaging",
  "Made and shipped domestically, avoiding the emissions of overseas freight",
  "Manufacturing processes held to strict environmental standards",
];

export default function Page() {
  return (
    <>
      <PageHero
        variant="fullBleed"
        image="Image: wide shot of the Infratech factory floor in Southern California, heaters on the line"
        eyebrow="Our factory"
        title="This is where your heater is built."
        body={<p>Southern California, USA. Since 1955.</p>}
        ctas={[{ label: "Watch the factory tour", href: href.ourFactory("factory-video") }]}
      />

      <Section code="S02" name="Maker statement">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-5">Many heater brands don&apos;t make the heaters they sell. We do.</h2>
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            <p>
              Plenty of brands design a product, order it from a factory they don&apos;t own, often overseas, and sell what
              arrives. We have done it the other way since 1955.
            </p>
            <p>
              Every part of an Infratech heater is made at our own state-of-the-art facility in Southern California: our
              name on the building, our people on the floor, and our hands on every element, housing, and control panel.
              That is our American promise: American-made heat at prices that compete with imported brands.
            </p>
          </div>
        </div>
      </Section>

      <Section code="S03" name="Where it's made" tone="panel">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium text-muted">Where it&apos;s made</p>
          <h2 className="h2">In our own factory in Southern California, by our own people.</h2>
          <p className="mt-4 text-muted">Follow your heater across the floor.</p>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {floorSteps.map((item) => (
            <li key={item.step}>
              <ImagePlaceholder label={`Image: ${item.title.toLowerCase()} on the factory floor`} className="aspect-[3/4]" />
              <p className="mt-4 text-sm text-muted">{item.step}</p>
              <p className="h3 mt-1">{item.title}</p>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section code="S04" name="People">
        <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-5">People who stand behind their work.</h2>
          <p className="text-muted lg:col-span-6 lg:col-start-7">
            From leadership to the shop floor, we work as one team under one roof. Every heater that leaves the floor is
            built by people whose names we know.
          </p>
        </div>
        <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
          {people.map((person) => (
            <li key={person.name}>
              <ImagePlaceholder label={`Image: portrait of ${person.name} on the factory floor`} className="aspect-[4/5]" />
              <p className="mt-4 text-sm text-muted">
                {person.role} · {person.years} <IllustrativeTag />
              </p>
              <p className="h3 mt-1">{person.name}</p>
              <p className="mt-2 text-sm text-muted">{person.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S05" name="Being the maker" tone="panel">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-5">Being the maker changes what we can do, and what we can promise.</h2>
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            <p>
              We can stand behind our heaters because we build every part of them: the elements, the housings, and the
              controls. Our people oversee each phase on site, from design to final quality control.
            </p>
            <p>
              That is why we can offer custom sizes, finishes, and control layouts for design-build teams, and why
              replacement parts for our heaters are never discontinued.
            </p>
          </div>
        </div>
      </Section>

      <Section code="S06" name="Turnaround">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 className="h2">Built here, shipped fast.</h2>
            <p className="mt-4 text-4xl font-semibold tracking-tight">
              Ships in days, not months <IllustrativeTag />
            </p>
          </div>
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            <p>
              Because every part is made in Southern California, our lead times aren&apos;t tied to overseas factories or
              global supply-chain delays. We build to order, check every unit, and ship it from the same floor.
            </p>
            <p>Need a custom size or control layout? Our team can tell you exactly when it will be ready.</p>
          </div>
        </div>
      </Section>

      <Section code="S07" name="Engineered, tested, certified" tone="panel">
        <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-5">Engineered, tested, and certified.</h2>
          <p className="text-muted lg:col-span-6 lg:col-start-7">
            Our heat has been built in America for more than 60 years, across comfort heat, automotive curing, and
            industrial heating. Every heater we make draws on that experience.
          </p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certified.map((item) => (
            <li key={item.title} className="border-t border-ink pt-4">
              <p className="font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S08" name="Sustainability">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 className="h2">Made at home, better for the planet.</h2>
            <p className="mt-4 text-muted">
              Building in the USA is better for our communities, our economy, and the environment.
            </p>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {planet.map((item) => (
              <li key={item} className="py-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section code="S09" name="Location and video" id="factory-video" tone="panel">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-4">
            <p className="mb-2 text-sm font-medium text-muted">Southern California</p>
            <h2 className="h2">See it for yourself.</h2>
            <p className="mt-4 text-muted">
              Our factory, our engineers, and our customer team all work in Southern California. Watch the tour: the floor
              is real, and so are the people.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={href.about("careers")} variant="secondary">
                Work with us
              </ButtonLink>
            </div>
          </div>
          <ImagePlaceholder label="Video still: Infratech factory tour, 2:30" className="aspect-video lg:col-span-8" />
        </div>
      </Section>

      <ClosingCTA code="S10" />
    </>
  );
}
