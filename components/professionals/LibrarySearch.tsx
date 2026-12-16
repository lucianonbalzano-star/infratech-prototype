"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { products } from "@/content/products";
import { href } from "@/lib/routes";

export function LibrarySearch() {
  const router = useRouter();
  const [text, setText] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const term = text.trim();
    const match = products.find((p) => p.name.toLowerCase() === term.toLowerCase());
    router.push(
      href.library(match ? { product: match.slug, audience: "installers-electricians" } : { q: term, audience: "installers-electricians" }),
    );
  };

  return (
    <form role="search" onSubmit={submit} className="flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="model-search" className="mb-2 block text-sm font-medium">
          Model or series
        </label>
        <input
          id="model-search"
          list="model-options"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by model, series, or document"
          className="min-h-12 w-full border border-line bg-white px-3 placeholder:text-muted"
        />
        <datalist id="model-options">
          {products.map((p) => (
            <option key={p.slug} value={p.name} />
          ))}
        </datalist>
      </div>
      <button type="submit" className={buttonClass("primary")}>
        Search the library
        <Search aria-hidden className="size-4" />
      </button>
    </form>
  );
}
