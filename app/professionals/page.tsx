import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DocLinks } from "@/components/DocLinks";
import { CoastNote, MountingTile } from "@/components/Mounting";
import { PageHero } from "@/components/PageHero";
import { ProjectsCarousel } from "@/components/ProjectsCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { IllustrativeTag, ImagePlaceholder, Section } from "@/components/ui";
import { VideoCardBody } from "@/components/VideoCard";
import { performanceFigures } from "@/content/professionals";
import { roles } from "@/content/roles";
import { videos } from "@/content/videos";
import { href, mountValues } from "@/lib/routes";

export const metadata: Metadata = { title: "Professionals" };

const support = [
  { title: "Specification support", text: "Help selecting series, capacity, mounting and finish.", href: href.expert({ audience: "trade" }) },
  { title: "Design Assist portal", text: "Try heater positions and share a project summary.", href: href.designAssist() },
  { title: "Technical support", text: "Product-specific answers, backed by the right technical documents.", href: href.contactSupport() },
  { title: "Training and programs", text: "Courses, Lunch & Learn sessions, and trade programs that keep your team current.", href: href.continuingEducation() },
];

const education = [
  { label: "Continuing Education", href: href.continuingEducation() },
  { label: "AIA course", href: href.aiaCourse() },
  { label: "In-person and virtual Lunch & Learns", href: href.lunchAndLearn() },
];

const programs = ["Preferred Installer", "Preferred Builder", "Preferred Retailer"].map((name) => ({
  label: name,
  href: href.tradePrograms(),
}));

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="h3 border-b border-ink pb-3">{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.label} className="border-b border-line">
            <Link href={link.href} className="flex items-center justify-between gap-3 py-4 font-medium hover:underline">
              {link.label}
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProfessionalsPage() {
  return (
    <>
      <PageHero
        variant="split"
        breadcrumbPath="/professionals"
        eyebrow="For professionals"
        title="Specify outdoor heating with confidence."
        body={<p>Premium electric outdoor heating, hand-built in the USA, with drawings, planning tools and people behind it for your next project.</p>}
        ctas={[
          { label: "Start a project with Design Assist", href: href.designAssist() },
          { label: "Open the Technical Library", href: href.library() },
        ]}
        image="Image: architect and installer reviewing a heated terrace"
      />

      <Section code="S02" name="Choose your role">
        <h2 className="h2 mb-8">Choose your role</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map((role) => (
            <li key={role.slug}>
              <Link href={href.role(role.slug)} className="group flex h-full flex-col justify-between gap-6 border border-line p-4 hover:border-ink">
                <span>
                  <span className="h3 block">{role.name.charAt(0) + role.name.slice(1).toLowerCase()}</span>
                  <span className="mt-2 block text-sm text-muted">{role.cardText}</span>
                </span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S03" name="How we support professionals" tone="panel">
        <h2 className="h2 mb-8">Support for every stage of your project</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {support.map((item) => (
            <li key={item.title}>
              <Link href={item.href} className="group flex h-full flex-col bg-white p-5">
                <ImagePlaceholder label={`Image: ${item.title.toLowerCase()}`} />
                <span className="h3 mt-4 underline-offset-4 group-hover:underline">{item.title}</span>
                <span className="mt-2 text-sm text-muted">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S04" name="Product performance teaser" note="values illustrative">
        <SectionHeader title="Performance you can specify" link={{ label: "See product performance", href: href.productPerformance() }} />
        <ul className="grid gap-6 md:grid-cols-3">
          {performanceFigures.map((figure) => (
            <li key={figure.label} className="border-t border-ink pt-4">
              <p className="text-h1-sm font-semibold lg:text-h1">
                {figure.value} <IllustrativeTag />
              </p>
              <p className="mt-2 text-muted">{figure.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section code="S05" name="Mounting options" tone="panel">
        <h2 className="h2 mb-8">Five ways to mount</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {mountValues.map((value) => (
            <li key={value}>
              <MountingTile value={value} showTrade />
            </li>
          ))}
        </ul>
        <CoastNote />
      </Section>

      <Section code="S06" name="Technical resources">
        <h2 className="h2 mb-8">Technical resources</h2>
        <div className="grid gap-6 lg:grid-cols-12">
          <DocLinks
            columns={2}
            className="lg:col-span-8"
            items={[
              { label: "BIM, CAD & Revit", type: "bim-cad-revit" },
              { label: "Specification sheets", type: "spec-sheet" },
              { label: "Installation guides", type: "installation-guide" },
              { label: "Brochures", type: "brochure" },
            ]}
          />
          <Link href={href.library()} className="group flex min-h-48 flex-col justify-between bg-ink p-6 text-white lg:col-span-4">
            <span className="h3 underline-offset-4 group-hover:underline">Technical Library</span>
            <span className="flex items-end justify-between gap-4">
              <span className="max-w-60 text-sm">Access CAD, BIM, Revit, and technical resources for your next project.</span>
              <ArrowRight aria-hidden className="size-4 shrink-0" />
            </span>
          </Link>
        </div>
      </Section>

      <Section code="S07" name="Technical videos" tone="panel">
        <SectionHeader title="Technical videos" link={{ label: "See all professional videos", href: href.videos({ audience: "pro" }) }} />
        <ul className="grid gap-6 md:grid-cols-3">
          {videos
            .filter((video) => video.audience === "pro")
            .slice(0, 3)
            .map((video) => (
              <li key={video.id}>
                <Link href={href.videos({ audience: "pro" })} className="group block h-full bg-white p-4">
                  <VideoCardBody video={video} />
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <Section code="S08" name="Education and programs">
        <h2 className="h2 mb-8">Education and programs</h2>
        <div className="grid gap-10 md:grid-cols-2 md:gap-6">
          <LinkList title="Education" links={education} />
          <LinkList title="Trade Programs" links={programs} />
        </div>
      </Section>

      <Section code="S09" name="Projects carousel" tone="panel">
        <ProjectsCarousel title="See warmth in every setting." />
      </Section>

      <ClosingCTA code="S10" variant="pro" />
    </>
  );
}
