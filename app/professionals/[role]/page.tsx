import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DocLinks } from "@/components/DocLinks";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { roleTools } from "@/components/professionals/RoleTool";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { ButtonLink, IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { roleFaqs } from "@/content/faqs";
import { getRole } from "@/content/roles";
import { href, roleSlugs } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => roleSlugs.map((role) => ({ role }));

type Props = { params: Promise<{ role: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getRole((await params).role)?.name };
}

export default async function RolePage({ params }: Props) {
  const role = getRole((await params).role);
  if (!role) notFound();
  const expert = href.expert({ audience: "trade", from: role.slug });
  const tool = roleTools[role.slug];
  const second = role.secondaryCta ?? { label: "Talk to a heating expert", href: expert };

  return (
    <>
      <PageHero
        variant="split"
        breadcrumbPath={href.role(role.slug)}
        eyebrow={role.name}
        title={role.title}
        body={
          <>
            <p>{role.body}</p>
            {role.who && <p className="mt-3 text-sm text-muted">{role.who}</p>}
          </>
        }
        ctas={[role.cta, second]}
        image={`Image: ${role.name.toLowerCase()} on a project with Infratech heaters`}
      />

      <Section code="S02" name="Proof" note="needs approval">
        <div className="grid gap-6 lg:grid-cols-2">
          <ImagePlaceholder label="Image: Partner logos (needs written approval)" className="min-h-40" />
          <figure className="border border-line p-6">
            <blockquote className="h3">“{role.testimonial.quote}”</blockquote>
            <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
              {role.testimonial.attribution} <IllustrativeTag />
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section code="S03" name="How we support you" tone="panel">
        <div className="mb-8 max-w-2xl">
          <h2 className="h2">{role.supportTitle}</h2>
          <p className="mt-3 text-muted">{role.supportIntro}</p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {role.support.map((item) => (
            <li key={item.title} className="bg-white p-6">
              <h3 className="h3">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S04" name={tool.name}>
        <tool.Component />
      </Section>

      <Section code="S05" name="Quick links" tone="panel">
        <h2 className="h2 mb-8">Quick links</h2>
        <DocLinks
          columns={4}
          items={role.quickLinks.map((link) => ({ ...link, audience: role.slug }))}
        />
      </Section>

      <Section code="S06" name="Program or education">
        <div className="flex flex-col gap-6 border border-ink p-6 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium text-muted">{role.program.eyebrow}</p>
            <h2 className="h2">{role.program.title}</h2>
            <p className="mt-3">{role.program.text}</p>
          </div>
          <div className="flex flex-col gap-3 lg:shrink-0">
            {role.program.links.map((link, index) => (
              <ButtonLink key={link.label} href={link.href} variant={index === 0 ? "primary" : "secondary"}>
                {link.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </Section>

      <Section code="S07" name="Projects carousel" tone="panel">
        <ProjectsCarousel title="See warmth in every setting." />
      </Section>

      <Section code="S08" name="FAQ and closing CTA">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="h2 lg:col-span-4">Common questions</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <FAQAccordion key={role.slug} items={roleFaqs[role.slug]} />
          </div>
        </div>
      </Section>

      <ClosingCTA
        code="S08"
        variant="pro"
        title={role.closing.title}
        text={role.closing.text}
        primary={role.closing.primary ?? role.cta}
        secondary={role.closing.secondary ?? { label: "Talk to our heating experts", href: expert }}
      />
    </>
  );
}
