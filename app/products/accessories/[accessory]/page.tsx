import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MiniDetail } from "@/components/products/MiniDetail";
import { getAccessory } from "@/content/accessories";
import { accessorySlugs, href } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => accessorySlugs.map((accessory) => ({ accessory }));

type Props = { params: Promise<{ accessory: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getAccessory((await params).accessory)?.name };
}

export default async function Page({ params }: Props) {
  const accessory = getAccessory((await params).accessory);
  if (!accessory) notFound();
  return (
    <MiniDetail
      path={href.accessory(accessory.slug)}
      eyebrow={`Accessories · ${accessory.label}`}
      title={accessory.title}
      body={accessory.body}
      image={`Image: ${accessory.name} on an installed heater`}
      ctas={[
        { label: "Talk to a heating expert", href: href.expert() },
        { label: "Request a complimentary heating plan", href: href.freeHeatingPlan() },
      ]}
      bestFor={accessory.bestFor}
      facts={accessory.facts}
      heaters={accessory.heaters}
      heatersTitle={`Heaters that work with ${accessory.name}`}
      docs={[
        { label: "Specification sheets", type: "spec-sheet" },
        { label: "Installation guides", type: "installation-guide" },
        { label: "Marketing assets", type: "marketing-assets" },
      ]}
      related={accessory.related}
    />
  );
}
