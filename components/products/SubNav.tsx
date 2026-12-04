"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink, cx } from "@/components/ui";

/** Sticky in-page navigation that appears once the hero has scrolled out of view. */
export function SubNav({ items, cta }: { items: { id: string; label: string }[]; cta: { label: string; href: string } }) {
  const marker = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const header = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 80;
      setVisible((marker.current?.getBoundingClientRect().top ?? 1) <= header);
      let current = items[0]?.id;
      for (const item of items) {
        const top = document.getElementById(item.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= header + 120) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <>
      <div ref={marker} aria-hidden />
      <nav
        aria-label="On this page"
        inert={!visible}
        className={cx(
          "fixed inset-x-0 top-(--header-h) z-30 border-b border-line bg-white transition-opacity duration-200 motion-reduce:transition-none",
          visible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="container-page flex h-14 items-center justify-between gap-4">
          <ul className="no-scrollbar flex h-full min-w-0 gap-1 overflow-x-auto">
            {items.map((item) => (
              <li key={item.id} className="flex">
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cx(
                    "flex items-center whitespace-nowrap border-b-2 px-3 text-sm font-medium",
                    active === item.id ? "border-ink" : "border-transparent text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={cta.href} className="min-h-10 shrink-0 py-2 max-md:hidden">
            {cta.label}
          </ButtonLink>
        </div>
      </nav>
    </>
  );
}
