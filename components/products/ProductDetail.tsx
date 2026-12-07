import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { DocLinks, type DocLinkItem } from "@/components/DocLinks";
import { MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { ImagePlaceholder, Section } from "@/components/ui";
import { getAutomotive } from "@/content/automotive";
import { getControl, integrations } from "@/content/controls";
import { getHeater, type Coverage as CoverageData, type Feature } from "@/content/heaters";
import { getProduct } from "@/content/products";
import { href, type ControlSlug, type HeaterSlug, type Mount } from "@/lib/routes";
import type { ProductCategory } from "@/lib/types";
import { Coverage } from "./Coverage";
import { SubNav } from "./SubNav";

type Model = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  overviewTitle: string;
  overview: string;
  features: Feature[];
  coverage?: {
    wattages: number[];
    data: Record<number, CoverageData>;
    section: { height: string; depth: string };
    elements: ("single" | "dual")[];
  };
  mounts: Mount[];
  controls: ControlSlug[];
  worksWith?: { heaters: HeaterSlug[]; platforms: string[] };
};

function model(category: ProductCategory, slug: string): Model | undefined {
  if (category === "heaters") {
    const h = getHeater(slug);
    return (
      h && {
        slug,
        name: h.name,
        ...h.detail,
        overviewTitle: "Distinctive form. Powerful performance.",
        coverage: { wattages: h.wattages, data: h.coverage, section: h.section, elements: h.elements },
        mounts: h.mounts,
        controls: h.compatibleControls.slice(0, 3),
      }
    );
  }
  if (category === "controls") {
    const c = getControl(slug);
    return (
      c && {
        slug,
        name: c.name,
        eyebrow: `${c.name} · ${c.type}`,
        ...c.detail,
        overviewTitle: "Clear control for every heated area.",
        mounts: [],
        controls: [],
        worksWith: {
          heaters: c.compatibleHeaters,
          platforms: integrations.filter((i) => c.integrations.includes(i.value)).map((i) => i.label),
        },
      }
    );
  }
  const a = getAutomotive(slug);
  return (
    a && {
      slug,
      name: a.name,
      ...a.detail,
      overviewTitle: "Focused heat that moves with the work.",
      coverage: { wattages: a.wattages, data: a.coverage, section: a.section, elements: a.elements },
      mounts: [],
      controls: a.compatibleControls,
    }
  );
}

function ProductLinkCard({ slug, summary }: { slug: string; summary?: string }) {
  const product = getProduct(slug)!;
  return (
    <Link href={product.href} className="group flex h-full flex-col border border-line p-4 hover:border-ink">
      <ImagePlaceholder label={`Image: ${product.name}`} />
      <span className="mt-4 text-sm text-muted">{product.label}</span>
      <span className="h3 mt-1 underline-offset-4 group-hover:underline">{product.name}</span>
      <span className="mt-2 text-sm text-muted">{summary ?? product.summary}</span>
    </Link>
  );
}

function LinkColumn({
  image,
  title,
  text,
  links,
}: {
  image: string;
  title: string;
  text: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="flex min-h-64 flex-col justify-between gap-6 bg-panel p-5">
        <ImagePlaceholder label={image} className="min-h-24 flex-1" />
        <div>
          <h2 className="h3 max-w-xs">{title}</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">{text}</p>
        </div>
      </div>
      <ul>
        {links.map((link) => (
          <li key={link.label} className="border-b border-line">
            <Link href={link.href} className="flex items-center gap-2 py-4 text-sm font-medium underline-offset-4 hover:underline">
              {link.label}
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const anchor = "scroll-mt-14";

export function ProductDetail({ category, slug }: { category: ProductCategory; slug: string }) {
  const item = model(category, slug);
  if (!item) return null;
  const path = getProduct(slug)!.href;
  const planLabel =
    category === "heaters" ? `Plan with the ${item.name}` : category === "controls" ? "Plan with this system" : "Plan with this model";
  const auto = category === "automotive";
  const related =
    category === "automotive"
      ? {
          controlsTitle: "Control the heat bay by bay",
          controlsText: "Run each work zone on its own, from simple switches to timers.",
          examplesTitle: "See it at work in the shop",
          examplesText: "Explore detail shops, body shops, and service bays heated by Infratech.",
          examplesLinks: [
            { label: "Detail shops", href: href.application("automotive") },
            { label: "Service bays", href: href.application("automotive") },
          ],
        }
      : {
          controlsTitle: category === "controls" ? "Explore custom controls" : "Complete your installation with custom controls",
          controlsText:
            category === "controls"
              ? "Match zones, levels, and timing to the way you use each area."
              : "Match zones, levels, and timing to the way the space is used.",
          examplesTitle: "See warmth in every setting.",
          examplesText: "Explore outdoor kitchens, patios, and gathering spaces with integrated heating.",
          examplesLinks: [
            { label: "Residential spaces", href: href.application("residential") },
            { label: "Commercial spaces", href: href.applications("commercial") },
          ],
        };
  const planHref = href.designAssist({ series: slug });

  const docs: DocLinkItem[] = [
    { label: "Installation guide", product: slug, type: "installation-guide" },
    { label: "Specification sheet", product: slug, type: "spec-sheet" },
    category === "heaters"
      ? { label: "BIM, CAD & Revit", product: slug, type: "bim-cad-revit" }
      : { label: "Wiring diagram", product: slug, type: "wiring-diagram" },
  ];

  const subNav = [
    { id: "overview", label: "Overview" },
    ...(item.coverage ? [{ id: "coverage", label: "Coverage" }] : []),
    { id: "compatibility", label: "Compatibility" },
    { id: "documents", label: "Documents" },
    { id: "projects", label: "Projects" },
  ];

  const controlLinks = (
    [
      ["Home Management System", "home-management-systems"],
      ["Solid State Control Package", "solid-state-control-packages"],
      ["Control your system with Alexa", "universal-control-packages"],
    ] as const
  )
    .filter(([, target]) => target !== slug)
    .map(([label, target]) => ({ label, href: href.control(target) }));

  return (
    <>
      <PageHero
        variant="split"
        breadcrumbPath={path}
        eyebrow={item.eyebrow}
        title={item.title}
        body={<p>{item.body}</p>}
        image={`Image: ${item.name} in use, evening`}
        ctas={[
          { label: planLabel, href: planHref },
          { label: "Talk to an expert", href: href.expert({ product: slug }) },
        ]}
      />

      <SubNav items={subNav} cta={{ label: planLabel, href: planHref }} />

      <Section code="S03" name="Overview" id="overview" className={anchor}>
        <div className="mb-10 max-w-xl">
          <h2 className="h2">{item.overviewTitle}</h2>
          <p className="mt-4">{item.overview}</p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {item.features.map((feature) => (
            <li key={feature.title}>
              <ImagePlaceholder label={feature.image} />
              <h3 className="h3 mt-4">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted">{feature.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {item.coverage && (
        <Section code="S04" name="Coverage interactive" note="values illustrative" id="coverage" className={anchor}>
          <SectionHeader
            eyebrow="Product coverage"
            title={auto ? "See how much area it can cure." : "See how much space it can heat."}
            text={
              auto
                ? "Choose a wattage to see its approximate work area. The diagram shows the approximate footprint for one heater at the recommended working distance."
                : "Compare power options and models. The diagram shows the approximate footprint for one heater at the published mounting height."
            }
          />
          <Coverage
            slug={slug}
            name={item.name}
            wattages={item.coverage.wattages}
            coverage={item.coverage.data}
            section={item.coverage.section}
            elements={item.coverage.elements}
            areaLabel={auto ? "Heated work area for one heater" : "Approximate area for one heater"}
            heightLabel={auto ? "Working distance" : "Ideal mounting height"}
          />
        </Section>
      )}

      <Section code="S05" name={item.worksWith ? "Works with" : "Compatibility"} id="compatibility" tone="panel" className={anchor}>
        {item.worksWith ? (
          <>
            <SectionHeader title="Works with" text="Heater series and integration platforms for this control." />
            <h3 className="h3 mb-4">Heater series</h3>
            <ul className="grid gap-6 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
              {item.worksWith.heaters.map((heater) => (
                <li key={heater}>
                  <ProductLinkCard slug={heater} />
                </li>
              ))}
            </ul>
            <h3 className="h3 mb-4 mt-10">Integration platforms</h3>
            {item.worksWith.platforms.length ? (
              <ul className="flex flex-wrap gap-3">
                {item.worksWith.platforms.map((platform) => (
                  <li key={platform} className="border border-line bg-white px-4 py-3 text-sm font-medium">
                    {platform}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">Manual operation. No platform connection.</p>
            )}
          </>
        ) : (
          <>
            {item.mounts.length > 0 && (
              <>
                <SectionHeader title="Mounting options" text="Select an option to see every heater that supports it." />
                <ul className="mb-16 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                  {item.mounts.map((mount) => (
                    <li key={mount}>
                      <MountingTile value={mount} showTrade />
                    </li>
                  ))}
                </ul>
              </>
            )}
            <SectionHeader title="Compatible controls" link={{ label: "Compare all controls", href: href.controls() }} />
            <ul className="grid gap-6 md:grid-cols-3">
              {item.controls.map((control) => (
                <li key={control} className="bg-white">
                  <ProductLinkCard
                    slug={control}
                    summary={
                      auto && control === "enhanced-timer-package"
                        ? "Timed operation so heat switches off when the cure cycle ends."
                        : undefined
                    }
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>

      <Section code="S06" name="Technical documents" id="documents" className={anchor}>
        <h2 className="h2 mb-8">Technical documents</h2>
        <DocLinks items={docs} />
      </Section>

      <Section code="S07" name="Related links" pad={false}>
        <div className="grid gap-10 pb-16 md:grid-cols-2 md:gap-6 lg:pb-24">
          <LinkColumn
            image="Image: control panel and wall dial"
            title={related.controlsTitle}
            text={related.controlsText}
            links={controlLinks}
          />
          <LinkColumn
            image="Image: heated terrace in use"
            title={related.examplesTitle}
            text={related.examplesText}
            links={related.examplesLinks}
          />
        </div>
      </Section>

      <Section code="S08" name="Projects carousel" note={`filtered by ${item.name}`} id="projects" className={anchor}>
        <ProjectsCarousel filter={{ product: slug }} title={`Projects with ${item.name}`} />
      </Section>

      <DesignAssistPromo
        code="S09"
        series={slug}
        title={auto ? "Plan heat around every bay." : undefined}
        text={
          auto
            ? "Explore heater placement around the seats and work areas in your layout."
            : "Sketch your layout and explore where heaters will keep every seat comfortable."
        }
      />
    </>
  );
}
