import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoastNote } from "@/components/Mounting";
import { MiniDetail } from "@/components/products/MiniDetail";
import { heaters } from "@/content/heaters";
import { mounting } from "@/content/mounting";
import { href, mountValues } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => mountValues.map((mount) => ({ mount }));

type Props = { params: Promise<{ mount: string }> };

const find = (value: string) => mounting.find((m) => m.value === value);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).mount)?.trade };
}

export default async function Page({ params }: Props) {
  const option = find((await params).mount);
  if (!option) notFound();
  const supported = heaters.filter((h) => h.mounts.includes(option.value)).map((h) => h.slug);
  return (
    <MiniDetail
      path={href.mountingOption(option.value)}
      eyebrow={`Mounting options · ${option.label}`}
      title={option.detail.title}
      body={option.detail.body}
      image={`Image: heater installed with a ${option.trade.toLowerCase()}`}
      ctas={[
        { label: "See compatible heaters", href: href.heaters({ mount: option.value }) },
        { label: "Talk to a heating expert", href: href.expert() },
      ]}
      bestFor={option.detail.bestFor}
      facts={option.detail.facts}
      note={<CoastNote />}
      heaters={supported}
      heatersTitle={`Heaters that support ${option.trade}`}
      docs={[
        { label: "Mounting and placement guide", type: "design-guide" },
        { label: "Installation guides", type: "installation-guide" },
        { label: "BIM, CAD & Revit", type: "bim-cad-revit" },
      ]}
      related={{ label: "Compare all mounting options", href: href.mountingOptions() }}
    />
  );
}
