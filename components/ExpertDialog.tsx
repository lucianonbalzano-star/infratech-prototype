"use client";

import Link from "next/link";
import { useRef } from "react";
import { X } from "lucide-react";
import { ExpertForm } from "@/components/forms/Forms";
import { buttonClass, cx } from "@/components/ui";
import { href } from "@/lib/routes";

/**
 * "Talk to a heating expert" opens the contact form in a pop-up, so the lead path
 * the client relies on from the home page is one click away on every page.
 */
export function ExpertDialog({ label, className }: { label: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className={cx(buttonClass("primary"), className)}>
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="expert-dialog-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[90vh] w-[min(640px,calc(100vw-2rem))] overflow-y-auto bg-white p-0 backdrop:bg-ink/60"
      >
        <div className="p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 id="expert-dialog-title" className="h2">
                Talk to a heating expert
              </h2>
              <p className="mt-2 text-sm text-muted">Tell us about your space, and our team will get back to you within 2 business days.</p>
            </div>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="flex size-11 shrink-0 items-center justify-center hover:bg-panel">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <ExpertForm />
          <p className="mt-6 text-sm">
            <Link href={href.expert()} className="underline underline-offset-4" onClick={() => dialog.current?.close()}>
              Open the full contact page
            </Link>
          </p>
        </div>
      </dialog>
    </>
  );
}
