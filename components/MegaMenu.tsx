"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { MegaMenu, NavCard, NavColumn } from "@/content/navigation";
import { MountingTile } from "@/components/Mounting";
import { cx } from "@/components/ui";

/** Closes the surface when any link inside it is used, including same-page query changes. */
const onLinkClick = (done: () => void) => (event: MouseEvent) => {
  if ((event.target as HTMLElement).closest("a")) done();
};

function ColumnTitle({ children, titleHref }: { children: ReactNode; titleHref?: string }) {
  const classes = "mb-3 block text-sm uppercase tracking-wide text-muted";
  return titleHref ? (
    <Link href={titleHref} className={cx(classes, "underline-offset-4 hover:text-ink hover:underline")}>
      {children}
    </Link>
  ) : (
    <p className={classes}>{children}</p>
  );
}

function Column({ column, className }: { column: NavColumn; className?: string }) {
  return (
    <div className={className}>
      <ColumnTitle titleHref={column.titleHref}>{column.title}</ColumnTitle>
      <ul className="space-y-1">
        {column.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="group block py-1.5">
              <span className="text-base font-medium underline-offset-4 group-hover:underline">{link.label}</span>
              {link.helper && <span className="block text-sm text-muted">{link.helper}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ card, className }: { card: NavCard; className?: string }) {
  return (
    <Link href={card.href} className={cx("group flex min-h-40 flex-col justify-between gap-4 bg-panel p-4", className)}>
      <span className="text-base font-medium underline-offset-4 group-hover:underline">{card.title}</span>
      {card.image && (
        <span className="flex min-h-16 items-center justify-center bg-placeholder p-3 text-center text-sm">{card.image}</span>
      )}
      <span className="flex items-end justify-between gap-4">
        <span className="max-w-60 text-sm text-muted">{card.text}</span>
        <ArrowRight aria-hidden className="size-4 shrink-0" />
      </span>
    </Link>
  );
}

export function MegaPanel({ menu, open, onNavigate }: { menu: MegaMenu; open: boolean; onNavigate: () => void }) {
  return (
    <div
      id={`menu-${menu.key}`}
      hidden={!open}
      onClick={onLinkClick(onNavigate)}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-y border-line bg-white"
    >
      <div className="container-page py-8">
        <div className="grid grid-cols-12 gap-6">
          {menu.leadCard && (
            <div className="col-span-4">
              <ColumnTitle>{menu.leadCard.title}</ColumnTitle>
              <Card card={menu.leadCard.card} />
            </div>
          )}
          {menu.columns.map((column) => (
            <Column
              key={column.title}
              column={column}
              className={
                menu.leadCard ? "col-span-6" : menu.mountingTiles ? "col-span-3" : menu.card ? "col-span-2 xl:col-span-2" : "col-span-3"
              }
            />
          ))}
          {menu.mountingTiles && (
            <div className="col-span-8">
              <ColumnTitle>{menu.mountingTiles.title}</ColumnTitle>
              <ul className="grid grid-cols-3 gap-3">
                {menu.mountingTiles.values.map((value) => (
                  <li key={value}>
                    <MountingTile value={value} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {menu.card && (
            <div className={menu.columns.length >= 3 ? "col-span-4 col-start-9 xl:col-span-4" : "col-span-4"}>
              <Card card={menu.card} className="h-full" />
            </div>
          )}
        </div>
        {menu.footerLink && (
          <div className="mt-6 border-t border-line pt-4">
            <Link href={menu.footerLink.href} className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
              {menu.footerLink.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function DrawerGroup({
  menu,
  current,
  expanded,
  onToggle,
  onNavigate,
}: {
  menu: MegaMenu;
  current: boolean;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `drawer-${menu.key}`;
  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-4 text-left text-h3"
      >
        <span className={cx(current && "underline underline-offset-8")}>{menu.label}</span>
        <ChevronDown aria-hidden className={cx("size-5 transition-transform", expanded && "rotate-180")} />
      </button>
      <div id={panelId} hidden={!expanded} onClick={onLinkClick(onNavigate)} className="space-y-6 pb-6">
        {menu.leadCard && (
          <div>
            <ColumnTitle>{menu.leadCard.title}</ColumnTitle>
            <Card card={menu.leadCard.card} />
          </div>
        )}
        {menu.columns.map((column) => (
          <Column key={column.title} column={column} />
        ))}
        {menu.mountingTiles && (
          <div>
            <ColumnTitle>{menu.mountingTiles.title}</ColumnTitle>
            <ul className="grid grid-cols-2 gap-3">
              {menu.mountingTiles.values.map((value) => (
                <li key={value}>
                  <MountingTile value={value} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {menu.card && <Card card={menu.card} />}
        {menu.footerLink && (
          <Link href={menu.footerLink.href} className="inline-flex items-center gap-2 text-sm font-medium">
            {menu.footerLink.label}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
