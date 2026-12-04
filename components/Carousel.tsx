"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Horizontal scroll-snap row: swipeable on touch, prev/next buttons everywhere. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    setEdges({
      start: node.scrollLeft <= 1,
      end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [update, children]);

  const move = (direction: 1 | -1) => {
    const node = ref.current;
    const item = node?.firstElementChild as HTMLElement | null;
    if (node && item) node.scrollBy({ left: direction * (item.offsetWidth + 24) });
  };

  const button = "flex min-h-10 items-center gap-2 border border-line px-3 text-sm font-medium hover:border-ink disabled:opacity-40 disabled:hover:border-line";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" className={button} onClick={() => move(-1)} disabled={edges.start}>
          <ArrowLeft aria-hidden className="size-4" /> Previous
        </button>
        <button type="button" className={button} onClick={() => move(1)} disabled={edges.end}>
          Next <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>
      <ul
        ref={ref}
        onScroll={update}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-1"
      >
        {Children.map(children, (child) => (
          <li className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">{child}</li>
        ))}
      </ul>
    </div>
  );
}
