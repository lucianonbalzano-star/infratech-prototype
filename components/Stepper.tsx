"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { buttonClass, cx } from "@/components/ui";

export type Option = { value: string; label: string };

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "zip" | "number" | "date" | "textarea" | "select" | "radio" | "checkboxes" | "file";
  required?: boolean;
  /** A function lets one field's choices depend on another. */
  options?: Option[] | ((values: Record<string, string>) => Option[]);
  hint?: string;
  autoComplete?: string;
  half?: boolean;
};

export type FormStep = { name: string; fields: Field[] };

/** Context carried in by a deep link, shown as a removable chip. */
export type Prefill = { param: string; label: string; field?: string };

export type Confirmation = {
  title: string;
  body: string;
  links: { label: string; href: string }[];
};

type Values = Record<string, string>;

const resolve = (field: Field, values: Values): Option[] =>
  typeof field.options === "function" ? field.options(values) : (field.options ?? []);

const display = (field: Field, values: Values) => {
  const choices = resolve(field, values);
  const parts = field.type === "checkboxes" ? values[field.name].split(",") : [values[field.name]];
  return parts.map((part) => choices.find((o) => o.value === part)?.label ?? part).join(", ");
};

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));
export const options = toOptions;

function validate(field: Field, value: string): string {
  const trimmed = value.trim();
  // Keep acronyms such as ZIP; lower-case the first letter of ordinary labels.
  const noun = /^[A-Z]{2}/.test(field.label) ? field.label : field.label[0].toLowerCase() + field.label.slice(1);
  if (!trimmed) return field.required ? `Enter ${noun}.` : "";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Enter an email like name@example.com.";
  if (field.type === "tel" && trimmed.replace(/\D/g, "").length < 7) return "Enter a phone number with at least 7 digits.";
  if (field.type === "zip" && !/^\d{5}(-\d{4})?$/.test(trimmed)) return "Enter a 5-digit ZIP code.";
  if (field.type === "number" && !(Number(trimmed) >= 0)) return "Enter a number of 0 or more.";
  return "";
}

const requiredMessage = (field: Field, value: string) => {
  const error = validate(field, value);
  if (error && !value.trim() && (field.type === "select" || field.type === "radio" || field.type === "checkboxes")) return "Choose an option.";
  return error;
};

function Control({
  field,
  choices,
  value,
  error,
  onChange,
  onBlur,
  idBase,
}: {
  field: Field;
  choices: Option[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
  idBase: string;
}) {
  const id = `${idBase}-${field.name}`;
  const describedBy = [error && `${id}-error`, field.hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cx("min-h-12 w-full border bg-white px-3 py-2", error ? "border-2 border-ink" : "border-line"),
  };
  const marker = field.required ? <span aria-hidden> *</span> : <span className="font-normal text-muted"> (optional)</span>;
  const messages = (
    <>
      {field.hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold">
          {error}
        </p>
      )}
    </>
  );

  if (field.type === "checkboxes") {
    const selected = value ? value.split(",") : [];
    return (
      <fieldset className="sm:col-span-2" aria-describedby={describedBy}>
        <legend className="mb-2 text-sm font-medium">
          {field.label}
          {marker}
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {choices.map((option, index) => {
            const checked = selected.includes(option.value);
            return (
              <label
                key={option.value}
                className={cx("flex min-h-11 cursor-pointer items-center gap-2 border px-3 py-2 text-sm", checked ? "border-ink bg-panel" : "border-line")}
              >
                <input
                  id={index === 0 ? id : undefined}
                  type="checkbox"
                  checked={checked}
                  onChange={() => {
                    const next = (checked ? selected.filter((v) => v !== option.value) : [...selected, option.value]).join(",");
                    onChange(next);
                    onBlur(next);
                  }}
                  className="accent-ink"
                />
                {option.label}
              </label>
            );
          })}
        </div>
        {messages}
      </fieldset>
    );
  }

  if (field.type === "radio") {
    return (
      <fieldset className="sm:col-span-2" aria-describedby={describedBy}>
        <legend className="mb-2 text-sm font-medium">
          {field.label}
          {marker}
        </legend>
        <div className="flex flex-wrap gap-2">
          {choices.map((option, index) => (
            <label
              key={option.value}
              className={cx(
                "flex min-h-11 cursor-pointer items-center gap-2 border px-3 text-sm",
                value === option.value ? "border-ink bg-panel" : "border-line",
              )}
            >
              <input
                id={index === 0 ? id : undefined}
                type="radio"
                name={`${idBase}-${field.name}`}
                value={option.value}
                checked={value === option.value}
                required={field.required}
                onChange={() => {
                  onChange(option.value);
                  onBlur(option.value);
                }}
                className="accent-ink"
              />
              {option.label}
            </label>
          ))}
        </div>
        {messages}
      </fieldset>
    );
  }

  return (
    <div className={cx(!field.half && "sm:col-span-2")}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {field.label}
        {marker}
      </label>
      {field.type === "select" ? (
        <select {...shared} value={value} onChange={(e) => onChange(e.target.value)} onBlur={(e) => onBlur(e.target.value)}>
          <option value="">Select…</option>
          {choices.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...shared} rows={4} value={value} onChange={(e) => onChange(e.target.value)} onBlur={(e) => onBlur(e.target.value)} />
      ) : field.type === "file" ? (
        <>
          <input {...shared} type="file" required={false} onChange={(e) => onChange(e.target.files?.[0]?.name ?? value)} />
          {value && <p className="mt-1 text-sm text-muted">Selected: {value}. Nothing is uploaded in the prototype.</p>}
        </>
      ) : (
        <input
          {...shared}
          type={field.type === "zip" ? "text" : field.type}
          inputMode={field.type === "zip" || field.type === "number" ? "numeric" : undefined}
          autoComplete={field.autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={(e) => onBlur(e.target.value)}
        />
      )}
      {messages}
    </div>
  );
}

/** Multi-step form shell. With a single step the progress bar and Back are hidden. No backend. */
export function Stepper({
  label,
  steps,
  initialValues = {},
  submitLabel = "Send request",
  note,
  prefills = [],
  confirmation,
}: {
  label: string;
  steps: FormStep[];
  initialValues?: Values;
  submitLabel?: string;
  note?: string;
  prefills?: Prefill[];
  confirmation: Confirmation | ((values: Values) => Confirmation);
}) {
  const idBase = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Values>({});
  const [done, setDone] = useState(false);
  const [context, setContext] = useState(prefills);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const stepChanged = useRef(false);

  const current = steps[step];
  const multi = steps.length > 1;
  const last = step === steps.length - 1;

  // Move focus to the new step or the confirmation so keyboard and screen reader users follow.
  useEffect(() => {
    if (done) confirmationRef.current?.focus();
    else if (stepChanged.current) formRef.current?.querySelector<HTMLElement>("[data-step-title]")?.focus();
  }, [step, done]);

  const goTo = (next: number) => {
    stepChanged.current = true;
    setStep(next);
  };

  const removePrefill = (item: Prefill) => {
    setContext((list) => list.filter((p) => p.param !== item.param));
    if (item.field) setValues((v) => ({ ...v, [item.field!]: "" }));
    const url = new URL(window.location.href);
    url.searchParams.delete(item.param);
    window.history.replaceState(null, "", url.pathname + url.search);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found: Values = {};
    for (const field of current.fields) {
      const error = requiredMessage(field, values[field.name] ?? "");
      if (error) found[field.name] = error;
    }
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`${idBase}-${firstInvalid}`)?.focus();
      return;
    }
    if (last) setDone(true);
    else goTo(step + 1);
  };

  if (done) {
    const result = typeof confirmation === "function" ? confirmation(values) : confirmation;
    const summary = steps
      .flatMap((s) => s.fields)
      .filter((field) => values[field.name]?.trim())
      .map((field) => ({ label: field.label, value: display(field, values) }))
      .concat(context.filter((item) => !item.field).map((item) => ({ label: "Context", value: item.label })));
    return (
      <div ref={confirmationRef} tabIndex={-1} role="status" className="border border-ink p-6">
        <p className="flex size-10 items-center justify-center bg-ink text-white">
          <Check aria-hidden className="size-5" />
        </p>
        <h2 className="h2 mt-4">{result.title}</h2>
        <p className="mt-3 text-muted">{result.body}</p>
        <h3 className="mt-6 text-sm font-semibold">What you sent</h3>
        <dl className="mt-2 border-t border-line">
          {summary.map((row) => (
            <div key={row.label} className="grid gap-1 border-b border-line py-2 text-sm sm:grid-cols-3 sm:gap-4">
              <dt className="text-muted">{row.label}</dt>
              <dd className="break-words sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">This is a prototype. Nothing was sent.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {result.links.map((link, index) => (
            <Link key={link.label} href={link.href} className={buttonClass(index === 0 ? "primary" : "secondary")}>
              {link.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit} aria-label={label} className="border border-line p-4 sm:p-6">
      {multi && (
        <div className="mb-6">
          <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((s, index) => (
              <li key={s.name} aria-current={index === step ? "step" : undefined}>
                <span className={cx("block h-1.5", index <= step ? "bg-ink" : "bg-placeholder")} />
                <span className={cx("mt-2 block text-sm", index === step ? "font-semibold" : "text-muted")}>
                  {index + 1}. {s.name}
                </span>
              </li>
            ))}
          </ol>
          <h2 data-step-title tabIndex={-1} className="h3 mt-6">
            Step {step + 1} of {steps.length}: {current.name}
          </h2>
        </div>
      )}
      {context.length > 0 && (
        <ul aria-label="Carried over from the page you came from" className="mb-4 flex flex-wrap gap-2">
          {context.map((item) => (
            <li key={item.param}>
              <button
                type="button"
                aria-label={`Remove ${item.label}`}
                onClick={() => removePrefill(item)}
                className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1 text-sm"
              >
                {item.label}
                <X aria-hidden className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mb-4 text-sm text-muted">Fields marked * are required.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {current.fields.map((field) => (
          <Control
            key={field.name}
            idBase={idBase}
            field={field}
            choices={resolve(field, values)}
            value={values[field.name] ?? ""}
            error={errors[field.name]}
            onChange={(value) => {
              setValues((v) => ({ ...v, [field.name]: value }));
              if (errors[field.name]) setErrors((e) => ({ ...e, [field.name]: requiredMessage(field, value) }));
            }}
            onBlur={(value) => setErrors((e) => ({ ...e, [field.name]: requiredMessage(field, value) }))}
          />
        ))}
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <button type="button" onClick={() => goTo(step - 1)} className={buttonClass("secondary")}>
            <ArrowLeft aria-hidden className="size-4" /> Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className={buttonClass("primary")}>
          {last ? submitLabel : "Next"}
          <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>
      {note && <p className="mt-4 text-sm text-muted">{note}</p>}
    </form>
  );
}
