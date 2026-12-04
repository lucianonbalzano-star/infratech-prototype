import Link from "next/link";
import { footer } from "@/content/navigation";
import { href } from "@/lib/routes";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <Link href={href.home()} className="text-h3 font-bold tracking-tight">
              INFRATECH
            </Link>
            <p className="mt-3 max-w-60 text-sm text-muted">{footer.line}</p>
            <Link href={footer.about.href} className="mt-3 inline-block py-1 text-sm font-medium hover:underline">
              {footer.about.label}
            </Link>
          </div>
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="md:col-span-4">
              <p className="mb-3 text-sm font-semibold">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="inline-block py-1.5 text-sm hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© Infratech</span>
            {footer.legal.map((link) => (
              <Link key={link.label} href={link.href} className="hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
          <ul aria-label="Social media (placeholders)" className="flex gap-3">
            {["Social 1", "Social 2", "Social 3"].map((name) => (
              <li key={name} title={`${name} icon placeholder`} className="size-6 rounded-full border border-line bg-placeholder">
                <span className="sr-only">{name} icon placeholder</span>
              </li>
            ))}
          </ul>
          <span>Hand-built in the USA</span>
        </div>
      </div>
    </footer>
  );
}
