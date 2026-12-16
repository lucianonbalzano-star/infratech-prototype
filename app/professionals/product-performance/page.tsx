import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { heaters } from "@/content/heaters";
import { certifications } from "@/content/professionals";
import { formatWatts } from "@/lib/format";
import { href } from "@/lib/routes";

export const metadata: Metadata = { title: "Product Performance" };

const coverage = heaters.find((h) => h.slug === "c-cd-series")!.coverage;

export default function Page() {
  return (
    <ContentPage
      path="/professionals/product-performance"
      eyebrow="Technical guidance"
      title="Know how the heat performs."
      intro="How electric infrared heating works, what heat coverage to expect, and the references to check before you specify."
      closing="pro"
      sections={[
        {
          title: "How infrared heat works",
          text: [
            "An electric element gives off infrared energy that travels in a straight path and warms the people and surfaces it reaches, rather than the air in between.",
            "Mounting height, distance, angle, and wind change how comfortable a seat feels. The elements give a soft visible glow when on.",
          ],
        },
        {
          title: "Coverage by wattage",
          children: (
            <div className="overflow-x-auto" role="region" aria-label="Coverage by wattage" tabIndex={0}>
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="mb-3 text-left">
                  Approximate footprint for one heater <IllustrativeTag />
                </caption>
                <thead>
                  <tr className="border-b border-ink">
                    {["Power", "Area", "Dimensions", "Mounting height", "Voltage"].map((heading) => (
                      <th key={heading} scope="col" className="py-3 pr-4">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(coverage).map(([watts, row]) => (
                    <tr key={watts} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-medium">
                        {formatWatts(Number(watts))} <IllustrativeTag />
                      </th>
                      <td className="py-3 pr-4">{row.sqft} sq ft <IllustrativeTag /></td>
                      <td className="py-3 pr-4">{row.areaFt.join(" x ")} ft <IllustrativeTag /></td>
                      <td className="py-3 pr-4">{row.mountHeightFt} <IllustrativeTag /></td>
                      <td className="py-3">{row.voltage} <IllustrativeTag /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: "Certifications",
          children: (
            <ul className="grid gap-4 sm:grid-cols-3">
              {certifications.map((item) => (
                <li key={item.mark} className="border border-line bg-white p-4">
                  <p className="h3">{item.mark} {item.mark === "CE" ? "marking" : "listing"} <IllustrativeTag /></p>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "Durability and serviceability",
          text: [
            "Heaters are hand-built in the USA for year-round use indoors and out. Near the coast, add Marine UpGrade in 316 stainless steel to any mount.",
            "Replacement parts and technical support help keep installed systems running.",
          ],
        },
        {
          title: "Documents for your project",
          text: ["Specification sheets, installation guides and model files are in the Technical Library."],
          children: <ButtonLink href={href.library()}>Open the Technical Library</ButtonLink>,
        },
      ]}
    />
  );
}
