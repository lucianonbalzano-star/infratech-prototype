"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { href } from "@/lib/routes";
import { buttonClass } from "@/components/ui";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onClose();
    router.push(href.search(query.trim()));
  };

  return (
    <dialog
      ref={ref}
      aria-label="Search the site"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-0 w-screen max-w-none bg-white p-0"
    >
      <div className="container-page py-8">
        <form role="search" onSubmit={submit}>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="site-search" className="text-sm font-medium">
              Search products, documents, and pages
            </label>
            <button type="button" aria-label="Close search" onClick={onClose} className="flex size-11 items-center justify-center">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="site-search"
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try SL-Series or installation guide"
              className="min-h-12 w-full border border-ink bg-white px-4 placeholder:text-muted"
            />
            <button type="submit" className={buttonClass("primary")}>
              Search
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
