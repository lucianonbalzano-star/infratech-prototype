// Folder is "%5Fsitemap" because App Router treats a leading underscore as private.
import type { Metadata } from "next";
import Link from "next/link";
import { routes, type SitemapGroup } from "@/lib/routes";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Pages" };

const groups: SitemapGroup[] = ["Home", "Products", "Applications", "Planning", "Professionals", "Resources", "Global"];

export default function SitemapPage() {
  return (
    <Section code="S01" name="Dev index">
      <h1 className="h1">All pages</h1>
      <p className="mt-3 text-muted">
        {routes.length} routes, grouped as in the FigJam sitemap. For team review only.{" "}
        <Link href="/_components" className="text-ink underline">
          Component preview
        </Link>
      </p>
      <div className="mt-10 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <div key={group}>
            <h2 className="h3 border-b border-ink pb-2">{group}</h2>
            <ul>
              {routes
                .filter((route) => route.group === group)
                .map((route) => (
                  <li key={route.path} className="border-b border-line">
                    <Link href={route.path} className="block py-2 hover:underline">
                      <span className="block text-sm font-medium">{route.title}</span>
                      <span className="block break-all text-sm text-muted">
                        {route.path} · {route.template}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
