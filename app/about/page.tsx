import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";

export const metadata: Metadata = { title: "About Infratech" };

export default function Page() {
  return (
    <ContentPage
      path="/about"
      eyebrow="About Infratech"
      title="Warmth, wherever."
      intro="Some of the best moments happen outside, and people should not have to leave them because the evening turned cool."
      sections={[
        {
          title: "Why we do this",
          text: [
            "A dinner that runs long. A terrace full of guests. A work bay with the door open. We make electric outdoor heating for the places where people want to stay.",
            "Heating is our craft. We engineer for performance, build by hand and customize at any scale, from one patio to an entire venue.",
          ],
        },
        {
          title: "Hand-built in the USA",
          text: ["Each heater is assembled and checked by people who know the product. That makes custom finishes and project requirements practical."],
          children: <ImagePlaceholder label="Image: technician assembling a heater at the workbench" className="aspect-video" />,
        },
        {
          title: "Heritage",
          text: ["Decades of heating engineering inform every profile, element and control we offer."],
          children: (
            <p className="h3">
              70+ years of heritage <IllustrativeTag />
            </p>
          ),
        },
        {
          title: "The people behind the products",
          text: ["Engineers, builders and support staff who answer questions about real installations."],
          children: <ImagePlaceholder label="Image: Infratech team on the factory floor" className="aspect-video" />,
        },
      ]}
    />
  );
}
