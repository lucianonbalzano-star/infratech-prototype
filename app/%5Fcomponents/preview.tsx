"use client";

import { useState } from "react";
import { FilterBar, type FilterState } from "@/components/FilterBar";
import { Stepper } from "@/components/Stepper";
import { mounting } from "@/content/mounting";
import { href } from "@/lib/routes";

export function FilterPreview() {
  const [values, setValues] = useState<FilterState>({});
  return (
    <FilterBar
      values={values}
      onChange={setValues}
      resultCount={5}
      groups={[
        { key: "mount", label: "Mounting", kind: "mount", options: mounting.map((m) => ({ value: m.value, label: m.label })) },
        { key: "elements", label: "Elements", kind: "segmented", options: [{ value: "single", label: "Single element" }, { value: "dual", label: "Dual element" }] },
        { key: "watts", label: "Capacity", kind: "select", anyLabel: "All wattages", options: [{ value: "1500", label: "1,500W" }] },
      ]}
    />
  );
}

export function StepperPreview() {
  return (
    <Stepper
      label="Sample form"
      steps={[
        { name: "Your space", fields: [{ name: "space", label: "Space type", type: "select", required: true, options: [{ value: "patio", label: "Patio" }] }] },
        { name: "Contact", fields: [{ name: "email", label: "Email", type: "email", required: true }] },
      ]}
      confirmation={{ title: "Thanks, we have it.", body: "Sample confirmation.", links: [{ label: "Heaters", href: href.heaters() }] }}
    />
  );
}
