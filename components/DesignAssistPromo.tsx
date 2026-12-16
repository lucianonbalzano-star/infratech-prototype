import { href } from "@/lib/routes";
import { ButtonLink, IllustrativeTag, Section } from "@/components/ui";

function PlanDrawing() {
  const vertical = Array.from({ length: 23 }, (_, i) => 20 + i * 20);
  const horizontal = Array.from({ length: 13 }, (_, i) => 20 + i * 20);
  const chair = "fill-placeholder stroke-muted";
  return (
    <svg
      viewBox="0 0 500 320"
      role="img"
      aria-label="Example plan of a covered patio with a dining table, benches and two heater bars"
      className="h-auto w-full bg-white text-[10px]"
    >
      <g className="stroke-line" strokeWidth="1">
        {vertical.map((x) => (
          <line key={x} x1={x} x2={x} y1="20" y2="300" />
        ))}
        {horizontal.map((y) => (
          <line key={y} x1="20" x2="480" y1={y} y2={y} />
        ))}
      </g>
      <rect x="20" y="20" width="460" height="280" fill="none" className="stroke-ink" />
      <rect x="20" y="20" width="460" height="16" className="fill-placeholder stroke-muted" />
      <text x="250" y="31" textAnchor="middle" className="fill-ink">House wall</text>
      <rect x="96" y="66" width="108" height="9" className="fill-ink" />
      <rect x="286" y="66" width="108" height="9" className="fill-ink" />
      <rect x="170" y="130" width="160" height="62" className={chair} />
      <text x="250" y="164" textAnchor="middle" className="fill-ink">Dining table</text>
      <rect x="224" y="100" width="40" height="24" className={chair} />
      <rect x="224" y="198" width="40" height="24" className={chair} />
      <rect x="118" y="148" width="40" height="26" className={chair} />
      <rect x="342" y="148" width="40" height="26" className={chair} />
      <rect x="390" y="236" width="76" height="52" className={chair} />
      <text x="428" y="265" textAnchor="middle" className="fill-ink">Bench</text>
      <rect x="40" y="236" width="76" height="30" className={chair} />
      <text x="78" y="254" textAnchor="middle" className="fill-ink">Bench</text>
    </svg>
  );
}

export function DesignAssistPromo({
  code,
  series,
  title = "Plan the heat around your space.",
  text = "Place heaters in your layout, try mounts and sizes, and see the heat coverage take shape.",
  label = "Try Design Assist",
}: {
  code: string;
  series?: string;
  title?: string;
  text?: string;
  label?: string;
}) {
  return (
    <Section code={code} name="Design Assist promo" tone="panel">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
        <figure className="border border-line p-3 lg:col-span-7">
          <figcaption className="mb-3 flex justify-between gap-4 text-sm text-muted">
            <span>Example · Covered patio</span>
            <span>20 × 14 ft</span>
          </figcaption>
          <PlanDrawing />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden className="inline-block h-1.5 w-4 bg-ink" /> Heater location
            </span>
            <IllustrativeTag />
          </div>
        </figure>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="mb-3 text-sm font-medium text-muted">Design Assist</p>
          <h2 className="h2">{title}</h2>
          <p className="mt-3">{text}</p>
          <ButtonLink href={href.designAssist({ series })} className="mt-6">
            {label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
