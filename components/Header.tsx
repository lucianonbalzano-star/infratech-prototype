"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { headerCta, megaMenus } from "@/content/navigation";
import { href, sectionForPath, type SectionKey } from "@/lib/routes";
import { ButtonLink, cx } from "@/components/ui";
import { MegaPanel, DrawerGroup } from "@/components/MegaMenu";
import { SearchOverlay } from "@/components/SearchOverlay";
import { ExpertDialog } from "@/components/ExpertDialog";

const HOVER_INTENT_MS = 150;

type OpenState = { key: SectionKey; path: string; via: "hover" | "click" } | null;

export function Header() {
  const pathname = usePathname();
  const section = sectionForPath(pathname);
  const [openState, setOpenState] = useState<OpenState>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<Partial<Record<SectionKey, HTMLButtonElement | null>>>({});
  const timer = useRef<number | undefined>(undefined);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState<SectionKey | null>(null);

  // A menu only counts as open on the page where it was opened, so route changes close it.
  const open = openState && openState.path === pathname ? openState : null;

  const clearTimer = () => window.clearTimeout(timer.current);
  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpenState(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      triggers.current[open.key]?.focus();
      close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, close]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const closeDrawer = useCallback(() => drawerRef.current?.close(), []);

  useEffect(() => {
    closeDrawer();
  }, [pathname, closeDrawer]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) closeDrawer();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [closeDrawer]);

  const toggle = (key: SectionKey) => {
    clearTimer();
    setOpenState((current) => {
      const isOpen = current?.key === key && current.path === pathname;
      // A click on a hover-opened menu pins it instead of closing it.
      if (isOpen && current.via === "click") return null;
      return { key, path: pathname, via: "click" };
    });
  };

  const hoverIn = (key: SectionKey, pointerType: string) => {
    if (pointerType !== "mouse") return;
    clearTimer();
    timer.current = window.setTimeout(() => {
      setOpenState((current) =>
        current?.key === key && current.path === pathname ? current : { key, path: pathname, via: "hover" },
      );
    }, HOVER_INTENT_MS);
  };

  const hoverOut = (pointerType: string) => {
    if (pointerType !== "mouse") return;
    clearTimer();
    timer.current = window.setTimeout(() => {
      setOpenState((current) => (current?.via === "hover" ? null : current));
    }, HOVER_INTENT_MS);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 h-(--header-h) border-b border-line bg-white">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <Link href={href.home()} className="text-h3 font-bold tracking-tight">
          INFRATECH
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch">
            {megaMenus.map((menu) => {
              const isOpen = open?.key === menu.key;
              const isCurrent = section === menu.key;
              return (
                <li
                  key={menu.key}
                  className="flex"
                  onPointerEnter={(e) => hoverIn(menu.key, e.pointerType)}
                  onPointerLeave={(e) => hoverOut(e.pointerType)}
                  onBlur={(e) => {
                    const next = e.relatedTarget as Node | null;
                    if (isOpen && next && !e.currentTarget.contains(next)) close();
                  }}
                >
                  <button
                    ref={(node) => {
                      triggers.current[menu.key] = node;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${menu.key}`}
                    onClick={() => toggle(menu.key)}
                    className="group flex h-full items-center px-2 text-sm font-medium xl:px-4"
                  >
                    <span
                      className={cx(
                        "flex items-center gap-1 border-b-2 py-1",
                        isCurrent || isOpen ? "border-ink" : "border-transparent group-hover:border-line",
                      )}
                    >
                      {menu.label}
                      <ChevronDown aria-hidden className={cx("size-4 transition-transform", isOpen && "rotate-180")} />
                    </span>
                    {isCurrent && <span className="sr-only">(current section)</span>}
                  </button>
                  <MegaPanel menu={menu} open={isOpen} onNavigate={close} />
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search"
            aria-haspopup="dialog"
            onClick={() => {
              close();
              setSearchOpen(true);
            }}
            className="flex size-11 items-center justify-center hover:bg-panel"
          >
            <Search aria-hidden className="size-5" />
          </button>
          <ExpertDialog label={headerCta.label} className="max-lg:hidden" />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => {
              drawerRef.current?.showModal();
              setDrawerOpen(true);
            }}
            className="flex size-11 items-center justify-center hover:bg-panel lg:hidden"
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id="mobile-drawer"
        aria-label="Menu"
        onClose={() => {
          setDrawerOpen(false);
          setExpanded(null);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 open:flex open:flex-col"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Link href={href.home()} onClick={closeDrawer} className="text-h3 font-bold tracking-tight">
            INFRATECH
          </Link>
          <button type="button" aria-label="Close menu" onClick={closeDrawer} className="flex size-11 items-center justify-center">
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4">
          {megaMenus.map((menu) => (
            <DrawerGroup
              key={menu.key}
              menu={menu}
              current={section === menu.key}
              expanded={expanded === menu.key}
              onToggle={() => setExpanded((value) => (value === menu.key ? null : menu.key))}
              onNavigate={closeDrawer}
            />
          ))}
        </nav>
        <div className="shrink-0 border-t border-line p-4" onClick={closeDrawer}>
          <ButtonLink href={headerCta.href} className="w-full">
            {headerCta.label}
          </ButtonLink>
        </div>
      </dialog>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
