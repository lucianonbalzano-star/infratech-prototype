"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Stepper, type Prefill } from "@/components/Stepper";
import { getDoc } from "@/content/documents";
import {
  expertConfirmations,
  expertSteps,
  freeHeatingPlanConfirmation,
  freeHeatingPlanSteps,
  registerConfirmation,
  registerSteps,
  roiConfirmation,
  roiSteps,
  submittalConfirmation,
  submittalSteps,
  supportConfirmation,
  supportSteps,
} from "@/content/forms";
import { getProduct } from "@/content/products";
import { audienceValues, routeTitles, type ContactAudience } from "@/lib/routes";

type Render = (params: URLSearchParams) => ReactNode;

function ReadParams({ render }: { render: Render }) {
  return render(new URLSearchParams(useSearchParams().toString()));
}

/** Renders the empty form in static HTML, then remounts it with values from the URL. */
function WithParams({ render }: { render: Render }) {
  return (
    <Suspense fallback={render(new URLSearchParams())}>
      <ReadParams render={render} />
    </Suspense>
  );
}

function collect(params: URLSearchParams) {
  const values: Record<string, string> = {};
  const prefills: Prefill[] = [];
  return {
    values,
    prefills,
    product(param: string, field: string, prefix: string) {
      const product = getProduct(params.get(param) ?? "");
      if (!product) return;
      values[field] = product.slug;
      prefills.push({ param, field, label: `${prefix}: ${product.name}` });
    },
  };
}

export function FreeHeatingPlanForm() {
  return (
    <WithParams
      render={(params) => {
        const c = collect(params);
        c.product("series", "products", "Starting with");
        return (
          <Stepper
            key={params.toString() ? "prefilled" : "empty"}
            label="Complimentary heating plan"
            steps={freeHeatingPlanSteps}
            initialValues={c.values}
            prefills={c.prefills}
            submitLabel="Request my complimentary heating plan"
            confirmation={freeHeatingPlanConfirmation}
          />
        );
      }}
    />
  );
}

export function RoiForm() {
  return (
    <Stepper
      label="Commercial ROI Review"
      steps={roiSteps}
      submitLabel="Request the review"
      note="Our commercial team reviews the numbers with you. Estimates are not shown online."
      confirmation={roiConfirmation}
    />
  );
}

const sourceName = (slug: string) =>
  routeTitles.applications[slug as keyof typeof routeTitles.applications] ??
  routeTitles.roles[slug as keyof typeof routeTitles.roles];

export function ExpertForm() {
  return (
    <WithParams
      render={(params) => {
        const c = collect(params);
        const audience = params.get("audience") as ContactAudience;
        if (audienceValues.includes(audience)) {
          c.values.audience = audience;
          const labels = { homeowner: "Homeowner", commercial: "Commercial", trade: "Trade professional" };
          c.prefills.push({ param: "audience", field: "audience", label: `You are: ${labels[audience]}` });
        }
        c.product("product", "product", "About");
        const from = sourceName(params.get("from") ?? "");
        if (from) c.prefills.push({ param: "from", label: `From: ${from} page` });
        return (
          <Stepper
            key={params.toString() ? "prefilled" : "empty"}
            label="Talk to a heating expert"
            steps={expertSteps}
            initialValues={c.values}
            prefills={c.prefills}
            submitLabel="Send message"
            confirmation={(values) => expertConfirmations[(values.audience as ContactAudience) || "homeowner"]}
          />
        );
      }}
    />
  );
}

export function SupportForm() {
  return (
    <WithParams
      render={(params) => {
        const c = collect(params);
        c.product("product", "product", "Model");
        const doc = getDoc(params.get("doc") ?? "");
        if (doc) {
          c.values.doc = doc.id;
          c.prefills.push({ param: "doc", field: "doc", label: `Document: ${doc.title}` });
        }
        return (
          <Stepper
            key={params.toString() ? "prefilled" : "empty"}
            label="Contact support"
            steps={supportSteps}
            initialValues={c.values}
            prefills={c.prefills}
            submitLabel="Send to support"
            confirmation={supportConfirmation}
          />
        );
      }}
    />
  );
}

export function RegisterForm() {
  return <Stepper label="Warranty registration" steps={registerSteps} submitLabel="Register heater" confirmation={registerConfirmation} />;
}

export function SubmittalBuilderForm() {
  return (
    <WithParams
      render={(params) => {
        const c = collect(params);
        c.product("series", "products", "Starting with");
        return (
          <Stepper
            key={params.toString() ? "prefilled" : "empty"}
            label="Submittal Builder"
            steps={submittalSteps}
            initialValues={c.values}
            prefills={c.prefills}
            submitLabel="Build the package"
            note="Only an email is required. Files in the Technical Library stay free to download without it."
            confirmation={submittalConfirmation}
          />
        );
      }}
    />
  );
}
