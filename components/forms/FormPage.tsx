import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IllustrativeTag, Section } from "@/components/ui";

export function FormPage({
  path,
  title,
  intro,
  gets,
  steps,
  response,
  children,
}: {
  path: string;
  title: string;
  intro: string;
  gets: string[];
  steps: string[];
  response: string;
  children: ReactNode;
}) {
  return (
    <Section code="S01" name="Form" pad={false}>
      <Breadcrumbs path={path} className="pt-6" />
      <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
        <div className="lg:col-span-4">
          <h1 className="h1">{title}</h1>
          <p className="mt-4">{intro}</p>
          <h2 className="mt-8 text-sm font-semibold">What you get</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {gets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-8 text-sm font-semibold">How it works</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
            {steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <h2 className="mt-8 text-sm font-semibold">Response time</h2>
          <p className="mt-2 text-sm">
            {response} <IllustrativeTag />
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">{children}</div>
      </div>
    </Section>
  );
}
