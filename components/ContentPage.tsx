import type { ReactNode } from "react";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import type { Cta } from "@/lib/types";

export type ContentSection = {
  title: string;
  text?: string[];
  children?: ReactNode;
  id?: string;
};

/** Simple hero, three to five content sections, closing CTA. */
export function ContentPage({
  path,
  eyebrow,
  title,
  intro,
  ctas,
  sections,
  closing = "default",
}: {
  path: string;
  eyebrow?: string;
  title: string;
  intro: string;
  ctas?: Cta[];
  sections: ContentSection[];
  closing?: "default" | "pro" | "commercial" | "support" | "legal" | "none";
}) {
  const code = (index: number) => `S${String(index + 2).padStart(2, "0")}`;
  return (
    <>
      <PageHero variant="simple" breadcrumbPath={path} eyebrow={eyebrow} title={title} body={<p>{intro}</p>} ctas={ctas} />
      {sections.map((section, index) => (
        <Section key={section.title} code={code(index)} name={section.title} id={section.id} tone={index % 2 === 0 ? "panel" : "white"}>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
            <h2 className="h2 lg:col-span-4">{section.title}</h2>
            <div className="min-w-0 space-y-4 lg:col-span-8">
              {section.text?.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
              {section.children}
            </div>
          </div>
        </Section>
      ))}
      {closing !== "none" && <ClosingCTA code={code(sections.length)} variant={closing} />}
    </>
  );
}
