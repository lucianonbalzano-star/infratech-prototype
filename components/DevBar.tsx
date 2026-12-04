"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { href } from "@/lib/routes";
import { cx } from "@/components/ui";

let annotate = false;
const listeners = new Set<() => void>();

function setAnnotate(value: boolean) {
  annotate = value;
  document.documentElement.dataset.annotate = value ? "1" : "0";
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function DevBar() {
  const pathname = usePathname();
  const on = useSyncExternalStore(
    subscribe,
    () => annotate,
    () => false,
  );

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("annotate");
    if (param === "1") setAnnotate(true);
    if (param === "0") setAnnotate(false);
  }, [pathname]);

  // Team review only: the published site hides the buttons. ?annotate=1 still works there.
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div className="fixed bottom-3 left-3 z-30 flex items-center border border-ink bg-white text-[12px] font-medium leading-4">
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setAnnotate(!on)}
        className={cx("px-3 py-2", on ? "bg-ink text-white" : "hover:bg-panel")}
      >
        Annotations
      </button>
      <Link href={href.sitemap()} className="border-l border-ink px-3 py-2 hover:bg-panel">
        Pages
      </Link>
    </div>
  );
}
