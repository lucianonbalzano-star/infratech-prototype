import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DesignAssistPromo } from "@/components/DesignAssistPromo";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { commercialStats, getApplication } from "@/content/applications";
import { applicationFaqs } from "@/content/faqs";
import { applicationSlugs, href } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => applicationSlugs.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getApplication((await params).slug)?.name };
}

export default async function ApplicationPage({ params }: Props) {
  const app = getApplication((await params).slug);
  if (!app) notFound();
  const commercial = app.variant === "commercial";
  const audience = commercial ? "commercial" : "homeowner";

  return (
    <>
      <PageHero
        variant="fullBleed"
        breadcrumbPath={`/applications/${app.slug}`}
        eyebrow={app.eyebrow}
        title={app.title}
        body={<p>{app.body}</p>}
        image={`Image: ${app.name.toLowerCase()} guests enjoying a heated space at dusk`}
        ctas={[
          { label: `Plan your ${app.space}`, href: href.designAssist() },
          { label: commercial ? "Talk to our commercial team" : "Talk to a heating expert", href: href.expert({ audience, from: app.slug }) },
        ]}
      />

      <Section code="S02" name={`How infrared heat feels ${app.feelsAt}`}>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 className="h2">{app.feelTitle ?? `How infrared heat feels ${app.feelsAt}`}</h2>
            {app.feelBody.map((text) => (
              <p key={text} className="mt-4">
                {text}
              </p>
            ))}
          </div>
          <ImagePlaceholder
            label={`Image: people warm and relaxed ${app.feelsAt}, heater elements glowing`}
            className="aspect-[4/3] lg:col-span-7 lg:col-start-6"
          />
        </div>
      </Section>

      <Section code="S03" name="Scenarios" pad={false}>
        <div className="pb-16 lg:pb-24">
          <h2 className="h2 mb-8">{app.scenariosTitle ?? "What could it look like in your space?"}</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {app.scenarios.map((scenario) => (
              <li key={scenario.title}>
                <ImagePlaceholder label={`Image: ${scenario.title.toLowerCase()} with heaters`} />
                <h3 className="h3 mt-5">{scenario.title}</h3>
                <p className="mt-2 max-w-md text-sm text-muted">{scenario.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {commercial && (
        <Section code="S04" name="Business value" note="values illustrative" tone="panel">
          <h2 className="h2 mb-8">What heating could add to your season.</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {commercialStats.map((stat) => (
              <li key={stat.title} className="bg-white p-6">
                <p className="text-h1-sm font-semibold lg:text-h1">
                  {stat.value} <IllustrativeTag />
                </p>
                <h3 className="h3 mt-3">{stat.title}</h3>
                <p className="mt-2 text-sm text-muted">{stat.text}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href={href.roiReview()} className="mt-8">
            Review the investment
          </ButtonLink>
        </Section>
      )}

      <Section code="S05" name="Product carousel">
        <ProductCarousel
          eyebrow={`Options for your ${app.slug === "residential" ? "home" : app.space}`}
          title={app.carouselTitle}
          text="Compare profiles, mounting options, and heat coverage for each series."
          ids={app.productIds}
        />
      </Section>

      <DesignAssistPromo code="S06" title={app.promoTitle} text={app.promoText} />

      <Section code="S07" name="Projects carousel" note={`filtered by ${app.name}`}>
        <ProjectsCarousel filter={{ application: app.slug }} title={app.projectsTitle ?? "See warmth in every setting."} />
      </Section>

      <Section code="S08" name="FAQ" pad={false}>
        <div className="grid gap-8 border-t border-line py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
          <div className="lg:col-span-5">
            <p className="mb-2 text-sm font-medium text-muted">Before you choose</p>
            <h2 className="h2">Practical answers for your project.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <FAQAccordion key={app.slug} items={applicationFaqs[app.slug]} />
          </div>
        </div>
      </Section>

      <ClosingCTA code="S09" variant={commercial ? "commercial" : "default"} />
    </>
  );
}
