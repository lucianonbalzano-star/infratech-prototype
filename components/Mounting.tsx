import Link from "next/link";
import { coastLine, getMounting } from "@/content/mounting";
import { href, type Mount } from "@/lib/routes";
import { cx } from "@/components/ui";

const bar = (
  <>
    <path d="M26 34 L78 50 L90 44 L38 28 Z" />
    <path d="M26 34 V40 L78 56 V50 M78 56 L90 50 V44" />
  </>
);

const ceiling = <path d="M18 16 L38 6 L102 26 L82 36 Z" />;

const drawings: Record<Mount, React.ReactNode> = {
  "under-ceiling": (
    <>
      {ceiling}
      <path d="M44 21 V32 M74 31 V42" />
      <g transform="translate(0 6)">{bar}</g>
    </>
  ),
  "recessed-ceiling": (
    <>
      <path d="M14 30 L46 14 L106 34 L74 50 Z" />
      <path d="M34 30 L48 23 L86 36 L72 43 Z" />
      <path d="M40 30 L76 42 M45 28 L81 39" />
    </>
  ),
  wall: (
    <>
      <path d="M42 6 L100 24 V62 L42 44 Z" />
      <path d="M50 28 V36 M82 38 V46" />
      <g transform="translate(-6 4)">{bar}</g>
    </>
  ),
  "high-ceiling": (
    <>
      {ceiling}
      <path d="M44 22 V46 M48 23 V47 M72 31 V55 M76 32 V56" />
      <g transform="translate(0 18)">{bar}</g>
    </>
  ),
  pole: (
    <>
      <g transform="translate(0 -18)">{bar}</g>
      <path d="M57 28 V64 M61 29 V64" />
      <path d="M49 66 L59 62 L69 66 L59 70 Z" />
    </>
  ),
};

export function MountingIcon({ type, className }: { type: Mount; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
      className={cx("h-auto w-full max-w-28", className)}
    >
      {drawings[type]}
    </svg>
  );
}

/**
 * One tile, two behaviors: a link to the mounting option page (default),
 * or a multi-select toggle when `onToggle` is given.
 */
export function MountingTile({
  value,
  showTrade = false,
  pressed,
  onToggle,
  note,
  className,
}: {
  value: Mount;
  showTrade?: boolean;
  pressed?: boolean;
  onToggle?: () => void;
  note?: React.ReactNode;
  className?: string;
}) {
  const option = getMounting(value);
  const content = (
    <>
      <MountingIcon type={value} className="mx-auto" />
      <span className="mt-2 block text-sm font-medium">{option.label}</span>
      {showTrade && <span className={cx("block text-sm", pressed ? "text-white" : "text-muted")}>{option.trade}</span>}
      {note}
    </>
  );
  const classes = cx(
    "flex h-full w-full flex-col border p-3 text-left",
    pressed ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink",
    className,
  );

  if (onToggle) {
    return (
      <button type="button" aria-pressed={pressed} onClick={onToggle} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href.heaters({ mount: value })} className={classes}>
      {content}
    </Link>
  );
}

/** Marine UpGrade is an upgrade, not a mount: a line under every set of mounting tiles. */
export function CoastNote({ variant = "install", className }: { variant?: keyof typeof coastLine; className?: string }) {
  return (
    <p className={cx("mt-4 text-sm", className)}>
      {coastLine[variant]}{" "}
      <Link href={href.accessory("marine-upgrade")} className="font-medium underline underline-offset-4">
        About Marine UpGrade
      </Link>
    </p>
  );
}
