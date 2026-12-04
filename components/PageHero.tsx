import type { ReactNode } from "react";
import type { Cta } from "@/lib/types";
import { ButtonLink, ImagePlaceholder, Section, cx } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProofStrip } from "@/components/ProofStrip";

type Props = {
  variant: "split" | "fullBleed" | "simple";
  title: string;
  eyebrow?: string;
  body?: ReactNode;
  ctas?: Cta[];
  image?: string;
  /** Three short proof items. */
  proof?: string[];
  /** Path used to build breadcrumbs. */
  breadcrumbPath?: string;
  /** Full-bleed only: fill the viewport below the header. */
  fillViewport?: boolean;
  code?: string;
  name?: string;
  note?: string;
  /** Extra content under the copy, such as a search field or meta row. */
  children?: ReactNode;
};

function Copy({ eyebrow, title, body, ctas, children }: Props) {
  return (
    <>
      {eyebrow && <p className="mb-3 text-sm font-medium text-muted">{eyebrow}</p>}
      <h1 className="h1">{title}</h1>
      {body && <div className="mt-4 max-w-xl text-base text-ink">{body}</div>}
      {ctas && ctas.length > 0 && (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {ctas.slice(0, 2).map((cta, index) => (
            <ButtonLink key={cta.label} href={cta.href} variant={cta.variant ?? (index === 0 ? "primary" : "secondary")}>
              {cta.label}
            </ButtonLink>
          ))}
        </div>
      )}
      {children}
    </>
  );
}

export function PageHero(props: Props) {
  const { variant, image, proof, breadcrumbPath, fillViewport, code = "S01", name = "Hero", note } = props;

  if (variant === "fullBleed") {
    return (
      <Section code={code} name={name} note={note} pad={false} contained={false}>
        <div
          className={cx(
            "relative flex flex-col bg-placeholder",
            fillViewport ? "min-h-[calc(100svh-var(--header-h))]" : "min-h-[560px]",
          )}
        >
          <div role="img" aria-label={image} className="absolute inset-0 flex items-start justify-end p-4 md:items-center md:p-16">
            <span className="max-w-56 text-right text-sm">{image}</span>
          </div>
          <div className="container-page relative flex flex-1 flex-col justify-center py-16">
            {/* Light scrim so copy stays readable over the future photograph. */}
            <div className="max-w-2xl bg-white/70 p-6 md:p-8">
              <Copy {...props} />
            </div>
          </div>
          {proof && (
            <div className="container-page relative pb-16">
              <ProofStrip items={proof} />
            </div>
          )}
        </div>
      </Section>
    );
  }

  if (variant === "split") {
    return (
      <Section code={code} name={name} note={note} pad={false} contained={false}>
        {breadcrumbPath && <Breadcrumbs path={breadcrumbPath} className="container-page pt-6" />}
        <div className="grid lg:grid-cols-12">
          <div className="container-page flex flex-col justify-center py-16 lg:col-span-5 lg:mx-0 lg:max-w-none lg:pl-[max(32px,calc((100vw-1280px)/2))] lg:pr-6">
            <Copy {...props} />
            {proof && <ProofStrip items={proof} className="mt-8" />}
          </div>
          <ImagePlaceholder label={image ?? "Image: product in use"} className="min-h-72 lg:col-span-7 lg:min-h-[560px]" />
        </div>
      </Section>
    );
  }

  return (
    <Section code={code} name={name} note={note} pad={false}>
      {breadcrumbPath && <Breadcrumbs path={breadcrumbPath} className="pt-6" />}
      <div className="pb-10 pt-12 lg:pb-16 lg:pt-16">
        <div className="max-w-3xl">
          <Copy {...props} />
        </div>
        {proof && <ProofStrip items={proof} className="mt-8" />}
      </div>
    </Section>
  );
}
