import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { DocLinks, type DocLinkItem } from "@/components/DocLinks";
import { CoastNote, MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { getAccessory } from "@/content/accessories";
import { getAutomotive } from "@/content/automotive";
import { getControl, integrations } from "@/content/controls";
import { getHeater, type Coverage as CoverageData, type Feature } from "@/content/heaters";
import { getProduct } from "@/content/products";
import { href, type AccessorySlug, type ControlSlug, type HeaterSlug, type Mount } from "@/lib/routes";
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
  accessories: AccessorySlug[];
  specs?: [string, string][];
  worksWith?: { heaters: HeaterSlug[]; platforms: string[] };
};

/** Product callouts carried over from the current site. To confirm per product with Infratech. */
const callouts: Record<ProductCategory, string[]> = {
  heaters: ["UL Listed", "Up to 93% efficient", "Hand-built in the USA", "3-year warranty"],
  controls: ["UL 508 listed panel", "NEMA 4 rated", "Made in the USA", "3-year warranty"],
  automotive: ["UL Listed", "Up to 93% efficient", "Hand-built in the USA", "3-year warranty"],
};

/** Every heater works with every control, so heater pages lead with the three we recommend. */
const recommendedControls: ControlSlug[] = ["universal-control-packages", "home-management-systems", "solid-state-control-packages"];

function model(category: ProductCategory, slug: string): Model | undefined {
  if (category === "heaters") {
    const h = getHeater(slug);
    return (
      h && {
        slug,
        name: h.name,
        ...h.detail,
        coverage: { wattages: h.wattages, data: h.coverage, section: h.section, elements: h.elements },
        mounts: h.mounts,
        controls: recommendedControls,
        accessories: h.accessories,
        specs: h.specs,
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
        accessories: [],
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
      accessories: [],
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

function AccessoryCard({ slug }: { slug: AccessorySlug }) {
  const accessory = getAccessory(slug)!;
  return (
    <Link href={href.accessory(slug)} className="group flex h-full flex-col border border-line bg-white p-4 hover:border-ink">
      <ImagePlaceholder label={`Image: ${accessory.name}`} />
      <span className="mt-4 text-sm text-muted">{accessory.label}</span>
      <span className="h3 mt-1 underline-offset-4 group-hover:underline">{accessory.name}</span>
      <span className="mt-2 text-sm text-muted">{accessory.summary}</span>
    </Link>
  );
}

/** "SL-Series" -> "SL Series", as the client writes it in running copy. */
const plainName = (name: string) => name.replace("-Series", " Series");

export function ProductDetail({ category, slug }: { category: ProductCategory; slug: string }) {
  const item = model(category, slug);
  if (!item) return null;
  const path = getProduct(slug)!.href;
  const heater = category === "heaters";
  const control = category === "controls";
  const auto = category === "automotive";
  const portable = slug === "comfort-garage-heater";
  const planLabel = heater ? `Plan with the ${plainName(item.name).replace(" Series", " series")}` : control ? "Plan with this control" : "Plan with this model";
  const related = auto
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
        controlsTitle: control ? "Explore custom controls" : "Complete your installation with custom controls",
        controlsText: control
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
  // Darren to confirm whether the portable heater belongs in Design Assist (client question, Dec 15).
  const showPlan = !portable;

  // Client order for all technical documentation: BIM/CAD/Revit, marketing assets, spec sheets, installation guide.
  const docs: DocLinkItem[] = control
    ? [
        { label: "Marketing assets", product: slug, type: "marketing-assets" },
        { label: "Specification sheet", product: slug, type: "spec-sheet" },
        { label: "Installation guide", product: slug, type: "installation-guide" },
      ]
    : [
        ...(heater && !portable ? [{ label: "BIM, CAD & Revit", product: slug, type: "bim-cad-revit" } as DocLinkItem] : []),
        { label: "Marketing assets", product: slug, type: "marketing-assets" },
        { label: "Specification sheet", product: slug, type: "spec-sheet" },
        { label: "Installation guide", product: slug, type: "installation-guide" },
      ];

  const subNav = [
    { id: "overview", label: "Overview" },
    ...(item.coverage ? [{ id: "coverage", label: "Heat coverage" }] : []),
    { id: "compatibility", label: item.worksWith ? "Works with" : "Controls & accessories" },
    { id: "documents", label: "Technical documentation" },
    { id: "projects", label: control ? "Case study" : "Applications" },
  ];

  const controlLinks = (
    [
      ["Home Management System", "home-management-systems"],
      ["Solid State Control Package", "solid-state-control-packages"],
      ["Control your heaters with Alexa", "universal-control-packages"],
    ] as const
  )
    .filter(([, target]) => target !== slug)
    .map(([label, target]) => ({ label, href: href.control(target) }));

  const expertCta = { label: "Talk to a heating expert", href: href.expert({ product: slug }) };

  return (
    <>
      <PageHero
        variant="split"
        breadcrumbPath={path}
        eyebrow={item.eyebrow}
        title={item.title}
        body={
          <>
            <p>{item.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Product callouts">
              {callouts[category].map((callout) => (
                <li key={callout} className="border border-ink px-3 py-1 text-sm font-medium">
                  {callout}
                </li>
              ))}
            </ul>
          </>
        }
        image={portable ? "Image: Comfort Garage Heater carried to a workbench" : `Image: ${item.name} in use, evening`}
        ctas={showPlan ? [{ label: planLabel, href: planHref }, expertCta] : [expertCta, { label: "Find a dealer", href: href.expert({ product: slug, audience: "homeowner" }) }]}
      />

      <SubNav items={subNav} cta={showPlan ? { label: planLabel, href: planHref } : expertCta} />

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
        {item.specs && (
          <div className="mt-12 max-w-xl">
            <h3 className="h3 mb-4">Specifications</h3>
            <dl className="border-t border-line text-sm">
              {item.specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-3 gap-4 border-b border-line py-3">
                  <dt className="font-medium">{label}</dt>
                  <dd className="col-span-2">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Section>

      {item.coverage && (
        <Section code="S04" name="Heat coverage interactive" note="values illustrative" id="coverage" className={anchor}>
          <SectionHeader
            eyebrow="Heat coverage"
            title={auto ? "See how much area it can cure." : portable ? "See how much space 1500 watts can heat." : "See how much space it can heat."}
            text={
              auto
                ? "Choose a wattage to see its approximate work area. The diagram shows the approximate footprint for one heater at the recommended working distance."
                : "Compare power options and models. The diagram shows the approximate heat coverage for one heater at the published mounting height."
            }
          />
          <Coverage
            slug={slug}
            name={item.name}
            wattages={item.coverage.wattages}
            coverage={item.coverage.data}
            section={item.coverage.section}
            elements={item.coverage.elements}
            areaLabel={auto ? "Heated work area for one heater" : "Approximate heat coverage for one heater"}
            heightLabel={auto ? "Working distance" : portable ? "Ideal distance" : "Ideal mounting height"}
          />
        </Section>
      )}

      <Section
        code="S05"
        name={item.worksWith ? "Works with" : "Mounting, controls & accessories"}
        id="compatibility"
        tone="panel"
        className={anchor}
      >
        {item.worksWith ? (
          <>
            <SectionHeader title="Works with" text="Every Infratech heater works with this control." />
            <h3 className="h3 mb-4">Heater series</h3>
            <ul className="grid gap-6 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
              {item.worksWith.heaters.map((h) => (
                <li key={h}>
                  <ProductLinkCard slug={h} />
                </li>
              ))}
            </ul>
            <h3 className="h3 mb-4 mt-10">Compatible platforms</h3>
            {item.worksWith.platforms.length ? (
              <ul className="flex flex-wrap gap-3" aria-label="Platform logos">
                {item.worksWith.platforms.map((platform) => (
                  <li key={platform} className="flex h-16 w-36 items-center justify-center border border-line bg-white text-sm font-medium">
                    Logo: {platform}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">Manual operation. No platform connection.</p>
            )}
            <div className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-5">
                <h3 className="h3">Wiring diagram</h3>
                <p className="mt-3">
                  We publish a sample wiring diagram for reference. Request the exact wiring diagram for your system so every control is wired to the right specs.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={href.contactSupport({ product: slug })}>Request your wiring diagram</ButtonLink>
                  <ButtonLink href={href.library({ product: slug, type: "wiring-diagram" })} variant="secondary">
                    Sample wiring diagram
                  </ButtonLink>
                </div>
              </div>
              <ImagePlaceholder label="Image: sample wiring diagram (reference only)" className="min-h-48 lg:col-span-6 lg:col-start-7" />
            </div>
          </>
        ) : (
          <>
            {item.mounts.length > 0 && (
              <>
                <SectionHeader
                  title="Mounting options and upgrades"
                  text="Select an option to see how it mounts and which heaters support it."
                  link={{ label: "All mounting options", href: href.mountingOptions() }}
                />
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
                  {item.mounts.map((mount) => (
                    <li key={mount}>
                      <MountingTile value={mount} showTrade />
                    </li>
                  ))}
                </ul>
                {item.accessories.includes("marine-upgrade") && <CoastNote />}
                <div className="mb-16" />
              </>
            )}
            <SectionHeader
              title={heater ? "Compatible controls & accessories" : "Compatible controls"}
              text={heater ? "Every Infratech heater works with every Infratech control. These are the ones we recommend most." : undefined}
              link={{ label: "Compare all controls", href: href.controls() }}
            />
            <ul className="grid gap-6 md:grid-cols-3">
              {item.controls.map((c) => (
                <li key={c} className="bg-white">
                  <ProductLinkCard
                    slug={c}
                    summary={
                      auto && c === "enhanced-timer-package"
                        ? "Timed operation so heat switches off when the cure cycle ends."
                        : undefined
                    }
                  />
                </li>
              ))}
            </ul>
            {item.accessories.length > 0 && (
              <>
                <h3 className="h3 mb-4 mt-10">{portable ? "The only upgrade" : "Accessories"}</h3>
                <ul className="grid gap-6 md:grid-cols-3">
                  {item.accessories.map((a) => (
                    <li key={a}>
                      <AccessoryCard slug={a} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </Section>

      <Section code="S06" name="Technical documentation" id="documents" className={anchor}>
        <h2 className="h2 mb-8">Technical documentation</h2>
        <DocLinks items={docs} columns={docs.length === 4 ? 4 : 3} />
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

      {control ? (
        <Section code="S08" name="Case study or video testimonial" note="replaces the projects carousel" id="projects" className={anchor}>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            <ImagePlaceholder label={`Video: customer testimonial about ${item.name}`} className="min-h-72 lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-muted">
                Case study <IllustrativeTag />
              </p>
              <h2 className="h2">One panel, every zone on the terrace.</h2>
              <p className="mt-3">
                How a restaurant runs its patio heating by zone and by hour with {item.name}, from setup to the first busy night.
              </p>
              <ButtonLink href={href.projects()} variant="secondary" className="mt-6">
                Read the case study
              </ButtonLink>
            </div>
          </div>
        </Section>
      ) : (
        <Section code="S08" name="Applications carousel" note={`filtered by ${item.name}`} id="projects" className={anchor}>
          <ProjectsCarousel filter={{ product: slug }} title={`${plainName(item.name)} applications`} />
        </Section>
      )}

      {showPlan && (
        <DesignAssistPromo
          code="S09"
          series={slug}
          title={auto ? "Plan heat around every bay." : undefined}
          text={
            auto
              ? "Explore heater placement around the work areas in your layout."
              : "Sketch your layout and plan heat coverage around your activity zones."
          }
        />
      )}
    </>
  );
}
