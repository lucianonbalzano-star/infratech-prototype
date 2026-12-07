import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { legalPages } from "@/content/legal";
import { href, legalSlugs, type LegalSlug } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => legalSlugs.map((page) => ({ page }));

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: legalPages[(await params).page as LegalSlug]?.title };
}

export default async function Page({ params }: Props) {
  const slug = (await params).page as LegalSlug;
  const page = legalPages[slug];
  if (!page) notFound();
  return (
    <ContentPage
      path={href.legal(slug)}
      title={page.title}
      intro="Placeholder text for the prototype. Final wording comes from legal review."
      closing="legal"
      sections={page.sections.map(([title, text]) => ({ title, text: [text] }))}
    />
  );
}
