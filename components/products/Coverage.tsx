"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink, IllustrativeTag, cx } from "@/components/ui";
import type { Coverage as CoverageData } from "@/content/heaters";
import { formatWatts } from "@/lib/format";
import { href } from "@/lib/routes";

type Props = {
  slug: string;
  name: string;
  wattages: number[];
  coverage: Record<number, CoverageData>;
  section: { height: string; depth: string };
  elements: ("single" | "dual")[];
  areaLabel: string;
  heightLabel?: string;
};

const move = "transition-all duration-200 ease-out motion-reduce:transition-none";

/** Oblique line drawing. The bar length follows the selected model. */
function HeaterDrawing({ lengthIn, section }: { lengthIn: number; section: Props["section"] }) {
  const length = lengthIn * 4.4;
  const stretch = { transform: `scaleX(${length})` };
  return (
    <svg viewBox="0 0 360 170" role="img" aria-label={`Heater drawing: length ${lengthIn} in, height ${section.height}, depth ${section.depth}`} className="h-auto w-full max-w-md text-[12px]">
      <g transform="translate(30 70)" className="stroke-ink" fill="none" strokeWidth="1.25">
        <rect x="0" y="0" height="34" width={length} className={cx("fill-white", move)} style={{ width: length }} />
        <rect x="8" y="9" height="16" className={cx("fill-placeholder", move)} style={{ width: length - 16 }} />
        <line x1="22" y1="-22" x2="23" y2="-22" vectorEffect="non-scaling-stroke" className={cx("origin-[22px_0]", move)} style={stretch} />
        <line x1="0" y1="0" x2="22" y2="-22" />
        <g className={move} style={{ transform: `translateX(${length}px)` }}>
          <path d="M0 0 L22 -22 V12 L0 34" />
          <path d="M28 -22 V12 M24 -22 H32 M24 12 H32" className="stroke-muted" />
          <path d="M4 40 L26 18" className="stroke-muted" />
        </g>
        <line x1="0" y1="52" x2="1" y2="52" vectorEffect="non-scaling-stroke" className={cx("stroke-muted", move)} style={stretch} />
        <line x1="0" y1="46" x2="0" y2="58" className="stroke-muted" />
        <line x1="0" y1="46" x2="0" y2="58" className={cx("stroke-muted", move)} style={{ transform: `translateX(${length}px)` }} />
      </g>
      <text x="30" y="148" className="fill-ink">Length {lengthIn} in</text>
      <text x="30" y="26" className="fill-ink">Height {section.height}</text>
      <text x="350" y="148" textAnchor="end" className="fill-ink">Depth {section.depth}</text>
    </svg>
  );
}

/** Top-down view: 24 ft wide by 12 ft deep, 15 units per foot. */
function AreaGrid({ areaFt }: { areaFt: [number, number] }) {
  const [depth, width] = areaFt;
  const unit = 15;
  const w = width * unit;
  const h = depth * unit;
  const x = 180 - w / 2;
  const y = 90 - h / 2;
  return (
    <svg viewBox="-4 -4 368 210" role="img" aria-label={`Top-down view of a ${depth} by ${width} foot heated area`} className="h-auto w-full bg-white text-[12px]">
      <g className="stroke-line" strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={i * 30} x2={i * 30} y1="0" y2="180" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="360" y1={i * 30} y2={i * 30} />
        ))}
      </g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className={cx("fill-placeholder stroke-ink", move)}
        style={{ x, y, width: w, height: h }}
        fillOpacity="0.75"
        strokeDasharray="4 3"
      />
      <rect x="160" y="86" width="40" height="8" className="fill-ink" />
      <text x="180" y="200" textAnchor="middle" className="fill-ink">
        {depth} x {width} ft
      </text>
    </svg>
  );
}

export function Coverage({ slug, name, wattages, coverage, section, elements, areaLabel, heightLabel = "Ideal mounting height" }: Props) {
  const id = useId();
  const ordered = [...wattages].sort((a, b) => b - a);
  const [watts, setWatts] = useState(ordered[0]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const data = coverage[watts];
  const [depth, width] = data.areaFt;

  const onKeyDown = (event: KeyboardEvent) => {
    const index = ordered.indexOf(watts);
    const next =
      event.key === "ArrowRight" ? (index + 1) % ordered.length
      : event.key === "ArrowLeft" ? (index - 1 + ordered.length) % ordered.length
      : event.key === "Home" ? 0
      : event.key === "End" ? ordered.length - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    setWatts(ordered[next]);
    tabs.current[next]?.focus();
  };

  const rows: [string, string][] = [
    ["Heat coverage dimensions", `${depth} x ${width} ft`],
    [heightLabel, data.mountHeightFt],
    ["Dimensions (W x H x D)", `${data.lengthIn} in x ${section.height} x ${section.depth}`],
    ["Power", formatWatts(watts)],
    ["Voltage", data.voltage],
    ["Elements", elements.map((e) => (e === "single" ? "Single" : "Dual")).join(" or ")],
  ];

  return (
    <>
      <div role="tablist" aria-label={`${name} wattage options`} className="flex flex-wrap items-center gap-2" onKeyDown={onKeyDown}>
        {ordered.map((option, index) => (
          <button
            key={option}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${option}`}
            aria-selected={option === watts}
            aria-controls={`${id}-panel`}
            tabIndex={option === watts ? 0 : -1}
            onClick={() => setWatts(option)}
            className={cx(
              "min-h-11 border px-4 text-sm font-medium",
              option === watts ? "border-ink bg-ink text-white" : "border-line text-muted hover:border-ink",
            )}
          >
            {formatWatts(option)}
          </button>
        ))}
        <IllustrativeTag />
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${watts}`} className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <HeaterDrawing lengthIn={data.lengthIn} section={section} />
          <IllustrativeTag />
          <dl className="mt-4">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 border-b border-line py-3 text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right">
                  {value} {label !== "Elements" && <IllustrativeTag />}
                </dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={href.designAssist({ series: slug, watts })} variant="secondary" className="mt-6">
            Plan with this model
          </ButtonLink>
        </div>

        <div className="border border-line bg-panel p-5 md:p-8 lg:col-span-6 lg:col-start-7">
          <p aria-live="polite" className="text-h1-sm font-semibold lg:text-h1">
            {data.sqft} sq ft <IllustrativeTag />
          </p>
          <p className="mb-6 text-sm text-muted">{areaLabel}</p>
          <AreaGrid areaFt={data.areaFt} />
          <p className="mt-3">
            <IllustrativeTag />
          </p>
        </div>
      </div>
    </>
  );
}
