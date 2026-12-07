import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";

export const metadata: Metadata = { title: "About Infratech" };

export default function Page() {
  return (
    <ContentPage
      path="/about"
      eyebrow="About Infratech"
      title="More of life, outside."
      intro="For over 50 years, we've designed and hand-built electric outdoor heating so the best moments outside can last a little longer."
      sections={[
        {
          title: "What we're here for",
          text: [
            "A dinner that runs long, a terrace full of guests, a work bay with the door open. We make electric outdoor heating for the places where people want to stay.",
            "Heating is our craft. We engineer for performance, build by hand, and customize at any scale, from one patio to an entire venue.",
          ],
        },
        {
          title: "Proudly hand-built in the USA",
          text: ["Each heater is assembled and checked by people who know the product. That makes custom finishes and project requirements practical."],
          children: <ImagePlaceholder label="Image: technician assembling a heater at the workbench" className="aspect-video" />,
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
      ]}
    />
  );
}
