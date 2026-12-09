import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { ImagePlaceholder, TextLink } from "@/components/ui";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "About Infratech" };

const factoryStats = [
  ["Since 1955", "building infrared heat in America"],
  ["93%", "energy efficiency"],
  ["Zero", "negative emissions"],
  ["UL 508", "Listed control manufacturer"],
];

const roles = ["Assembly technician", "Electrical engineer", "Customer support specialist"];

export default function Page() {
  return (
    <ContentPage
      path="/about"
      eyebrow="About Infratech"
      title="More of life, outside. Made in the USA since 1955."
      intro="Infratech has pioneered electric infrared heat since 1955. We design and build every heater at our own facility in Southern California, so the best moments outside can last a little longer."
      ctas={[
        { label: "Inside our factory", href: href.ourFactory() },
        { label: "Careers", href: href.about("careers"), variant: "secondary" },
      ]}
      sections={[
        {
          title: "Our factory: American craftsmanship, one roof",
          text: [
            "Every part of an Infratech heater is made at our own facility in Southern California. From first design to final quality control, our people oversee every phase on site, so quality stays consistent and orders turn around quickly.",
          ],
          children: (
            <div className="space-y-8">
              <ImagePlaceholder label="Image: wide shot of the Infratech facility in Southern California, heaters on the line" className="aspect-video" />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {factoryStats.map(([value, label]) => (
                  <div key={label}>
                    <p className="h2">{value}</p>
                    <p className="mt-1 text-sm text-muted">{label}</p>
                  </div>
                ))}
              </div>
              <TextLink href={href.ourFactory()}>See inside our factory</TextLink>
            </div>
          ),
        },
        {
          title: "Heritage",
          text: [
            "Since 1955, Infratech has helped build the American infrared industry. Our work across comfort heat, automotive curing, and industrial heat gives the team a rare depth of knowledge.",
          ],
          children: <p className="h3">Pioneering infrared heat since 1955</p>,
        },
        {
          title: "The people behind the products",
          text: [
            "Craftsmanship is a point of personal pride here. Each heater reflects the work of the people who built it, and every one of us, from leadership to the shop floor, is part of one team.",
          ],
          children: <ImagePlaceholder label="Image: Infratech team on the factory floor" className="aspect-video" />,
        },
        {
          id: "careers",
          title: "Careers",
          text: [
            "Join the team that builds Infratech heaters in Southern California. We offer competitive salaries and benefits, and we put our people's safety and well-being first.",
          ],
          children: (
            <div className="space-y-4">
              <ul className="divide-y divide-line border-y border-line">
                {roles.map((role) => (
                  <li key={role} className="flex flex-wrap items-center justify-between gap-2 py-4">
                    <span className="font-semibold">{role}</span>
                    <span className="text-sm text-muted">Full time · Southern California (example role)</span>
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
