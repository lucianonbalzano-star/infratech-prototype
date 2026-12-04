"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Mount } from "@/lib/routes";
import { AnnotationLabel, Chip, IllustrativeTag, buttonClass, cx } from "@/components/ui";
import { MountingTile } from "@/components/Mounting";

export type FilterGroup = {
  key: string;
  label: string;
  /** mount: multi-select tiles. chips: multi-select. segmented: one of, with an "any" choice. select: dropdown. */
  kind: "mount" | "chips" | "segmented" | "select";
  options: { value: string; label: string }[];
  anyLabel?: string;
  /** Option values are placeholder figures. */
  illustrative?: boolean;
};

export type FilterState = Record<string, string[]>;

type ControlsProps = {
  groups: FilterGroup[];
  values: FilterState;
  onChange: (next: FilterState) => void;
  compact?: boolean;
};

function Controls({ groups, values, onChange, compact }: ControlsProps) {
  const id = useId();
  const set = (key: string, list: string[]) => onChange({ ...values, [key]: list });
  const toggle = (key: string, value: string) => {
    const list = values[key] ?? [];
    set(key, list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:flex-wrap lg:gap-x-8 lg:gap-y-4">
      {groups.map((group) => {
        const selected = values[group.key] ?? [];
        if (group.kind === "select") {
          return (
            <div key={group.key}>
              <label htmlFor={`${id}-${group.key}`} className="mb-2 block text-sm font-semibold">
                {group.label} {group.illustrative && <IllustrativeTag />}
              </label>
              <select
                id={`${id}-${group.key}`}
                value={selected[0] ?? ""}
                onChange={(e) => set(group.key, e.target.value ? [e.target.value] : [])}
                className="min-h-10 min-w-48 border border-line bg-white px-3 text-sm"
              >
                <option value="">{group.anyLabel ?? "All"}</option>
                {group.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }
        return (
          <fieldset key={group.key} className={cx(group.kind === "mount" && "w-full")}>
            <legend className="mb-2 text-sm font-semibold">{group.label}</legend>
            {group.kind === "mount" ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {group.options.map((option) => (
                  <MountingTile
                    key={option.value}
                    value={option.value as Mount}
                    showTrade
                    pressed={selected.includes(option.value)}
                    onToggle={() => toggle(group.key, option.value)}
                    className={cx(compact && "lg:[&>svg]:hidden lg:p-2")}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {group.options.map((option) => (
                  <Chip
                    key={option.value}
                    pressed={selected.includes(option.value)}
                    onClick={() =>
                      group.kind === "segmented" ? set(group.key, [option.value]) : toggle(group.key, option.value)
                    }
                  >
                    {option.label}
                  </Chip>
                ))}
                {group.kind === "segmented" && (
                  <Chip pressed={selected.length === 0} onClick={() => set(group.key, [])}>
                    {group.anyLabel ?? "Any"}
                  </Chip>
                )}
              </div>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}

export function FilterBar({
  groups,
  values,
  onChange,
  resultCount,
  code = "S02",
}: {
  groups: FilterGroup[];
  values: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
  code?: string;
}) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<FilterState>(values);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  // Shrink the mounting tiles once the bar is stuck under the header.
  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 80;
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < offset),
      { rootMargin: `-${offset}px 0px 0px 0px` },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const active = groups.flatMap((group) =>
    (values[group.key] ?? []).map((value) => ({
      key: group.key,
      value,
      label: group.options.find((o) => o.value === value)?.label ?? value,
    })),
  );
  const reset = () => onChange({});
  const count = `${resultCount} ${resultCount === 1 ? "result" : "results"}`;

  return (
    <>
      <div ref={sentinel} aria-hidden />
      <div data-section={code} className="sticky top-(--header-h) z-20 border-y border-line bg-panel">
        <AnnotationLabel code={code} name="Filter bar" />
        <div className="container-page py-3 lg:py-4">
          <div className="hidden lg:block">
            <Controls groups={groups} values={values} onChange={onChange} compact={stuck} />
          </div>

          <div className="flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              aria-expanded={drawerOpen}
              onClick={() => {
                setDraft(values);
                setDrawerOpen(true);
                drawerRef.current?.showModal();
              }}
              className={buttonClass("secondary")}
            >
              <SlidersHorizontal aria-hidden className="size-4" />
              Filters{active.length > 0 && ` (${active.length})`}
            </button>
            <p className="text-sm font-medium">{count}</p>
          </div>

          <div className={cx("flex flex-wrap items-center gap-2 lg:mt-4", active.length > 0 ? "mt-3" : "max-lg:hidden")}>
            <p className="mr-2 text-sm font-medium max-lg:hidden" aria-live="polite">
              {count}
            </p>
            {active.map((item) => (
              <button
                key={`${item.key}-${item.value}`}
                type="button"
                aria-label={`Remove filter ${item.label}`}
                onClick={() =>
                  onChange({ ...values, [item.key]: (values[item.key] ?? []).filter((v) => v !== item.value) })
                }
                className="inline-flex items-center gap-1 rounded-full border border-ink bg-white px-3 py-1 text-sm"
              >
                {item.label}
                <X aria-hidden className="size-3.5" />
              </button>
            ))}
            {active.length > 0 && (
              <button type="button" onClick={reset} className="px-2 py-1 text-sm font-medium underline underline-offset-4">
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        aria-label="Filters"
        onClose={() => setDrawerOpen(false)}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 open:flex open:flex-col"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
          <p className="h3">Filters</p>
          <button type="button" aria-label="Close filters" onClick={() => drawerRef.current?.close()} className="flex size-11 items-center justify-center">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <Controls groups={groups} values={draft} onChange={setDraft} />
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line p-4">
          <button
            type="button"
            className={buttonClass("secondary")}
            onClick={() => {
              setDraft({});
              reset();
            }}
          >
            Reset
          </button>
          <button
            type="button"
            className={buttonClass("primary")}
            onClick={() => {
              onChange(draft);
              drawerRef.current?.close();
            }}
          >
            Apply
          </button>
        </div>
      </dialog>
    </>
  );
}
