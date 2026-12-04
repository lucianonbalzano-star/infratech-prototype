/* Small primitives shared by every template. */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export type ButtonVariant = "primary" | "secondary";

export const buttonClass = (variant: ButtonVariant = "primary") =>
  cx(
    "inline-flex min-h-12 items-center justify-center gap-3 border border-ink px-5 py-3 text-sm font-medium",
    variant === "primary" ? "bg-ink text-white hover:opacity-85" : "bg-white text-ink hover:bg-panel",
  );

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={cx(buttonClass(variant), className)}>
      {children}
      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cx("inline-flex items-center gap-2 py-1 text-sm font-medium underline-offset-4 hover:underline", className)}
    >
      {children}
      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
    </Link>
  );
}

export function ImagePlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cx("flex items-center justify-center bg-placeholder p-4 text-center", className ?? "aspect-[4/3]")}
    >
      <span className="max-w-xs text-sm text-ink">{label.startsWith("Image:") ? label : `Image: ${label}`}</span>
    </div>
  );
}

export function IllustrativeTag({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "inline-block rounded-full border border-line bg-placeholder px-2 align-middle text-[11px] font-medium leading-[18px] tracking-normal text-ink",
        className,
      )}
    >
      Illustrative
    </span>
  );
}

export function AnnotationLabel({ code, name, note }: { code: string; name: string; note?: string }) {
  return (
    <span className="annotation-label pointer-events-none absolute left-0 top-0 z-20 bg-ink px-2 py-1 text-[11px] font-medium leading-4 text-white">
      {[code, name, note].filter(Boolean).join(" · ")}
    </span>
  );
}

/** Every page section goes through this so it can be annotated. */
export function Section({
  code,
  name,
  note,
  id,
  tone = "white",
  pad = true,
  contained = true,
  className,
  children,
}: {
  code: string;
  name: string;
  note?: string;
  id?: string;
  tone?: "white" | "panel";
  pad?: boolean;
  contained?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-section={code}
      className={cx("relative", tone === "panel" && "bg-panel", pad && "section-y", className)}
    >
      <AnnotationLabel code={code} name={name} note={note} />
      {contained ? <div className="container-page">{children}</div> : children}
    </section>
  );
}

export function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "min-h-10 whitespace-nowrap border px-4 py-2 text-sm font-medium",
        pressed ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}
