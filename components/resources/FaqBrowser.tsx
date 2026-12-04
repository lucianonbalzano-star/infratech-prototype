"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Section, cx } from "@/components/ui";
import { supportFaqCategories, supportFaqs, type SupportFaqCategory } from "@/content/faqs";

export function FaqBrowser() {
  const [category, setCategory] = useState<SupportFaqCategory>("choosing");
  const [query, setQuery] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const term = query.trim().toLowerCase();
  const items = term
    ? Object.values(supportFaqs)
        .flat()
        .filter((faq, index, all) => all.findIndex((f) => f.q === faq.q) === index)
        .filter((faq) => `${faq.q} ${faq.a}`.toLowerCase().includes(term))
    : supportFaqs[category];

  const onKeyDown = (event: KeyboardEvent) => {
    const index = supportFaqCategories.findIndex((c) => c.value === category);
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + supportFaqCategories.length) % supportFaqCategories.length;
    setCategory(supportFaqCategories[next].value);
    tabs.current[next]?.focus();
  };

  return (
    <Section code="S02" name="Search, categories and answers" pad={false}>
      <div className="max-w-3xl pb-16 lg:pb-24">
        <h2 className="sr-only">Answers</h2>
        <label htmlFor="faq-search" className="mb-2 block text-sm font-medium">
          Search questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mb-6 min-h-12 w-full border border-ink bg-white px-4"
        />
        {term ? (
          <p aria-live="polite" className="mb-4 text-sm font-medium">
            {items.length} {items.length === 1 ? "result" : "results"} across all categories
          </p>
        ) : (
          <div role="tablist" aria-label="Question categories" onKeyDown={onKeyDown} className="mb-6 flex flex-wrap gap-2">
            {supportFaqCategories.map((item, index) => (
              <button
                key={item.value}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`faq-tab-${item.value}`}
                aria-selected={category === item.value}
                aria-controls="faq-panel"
                tabIndex={category === item.value ? 0 : -1}
                onClick={() => setCategory(item.value)}
                className={cx("min-h-11 border px-4 text-sm font-medium", category === item.value ? "border-ink bg-ink text-white" : "border-line hover:border-ink")}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <div id="faq-panel" role={term ? undefined : "tabpanel"} aria-labelledby={term ? undefined : `faq-tab-${category}`}>
          {items.length ? <FAQAccordion items={items} /> : <p className="text-muted">No questions match. Try another word or contact support.</p>}
        </div>
      </div>
    </Section>
  );
}
