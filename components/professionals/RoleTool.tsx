import Link from "next/link";
import { LibrarySearch } from "@/components/professionals/LibrarySearch";
import { PartnershipForm } from "@/components/professionals/InquiryForms";
import { MountingTile } from "@/components/Mounting";
import { ButtonLink, IllustrativeTag, ImagePlaceholder } from "@/components/ui";
import { mounting } from "@/content/mounting";
import { panelComparison, platforms } from "@/content/professionals";
import { href, mountValues, type RoleSlug } from "@/lib/routes";

function Architects() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
      <ImagePlaceholder label="Image: Design Assist layout with heater positions on a plan" className="aspect-[4/3] lg:col-span-7" />
      <div className="lg:col-span-4 lg:col-start-9">
        <h2 className="h2">Try placement before you draw it.</h2>
        <p className="mt-3">Preview heater positions and coverage, then ask for help with the specification.</p>
        <div className="mt-6 flex flex-col items-start gap-3">
          <ButtonLink href={href.designAssist()}>Start a project with Design Assist</ButtonLink>
          <ButtonLink href={href.expert({ audience: "trade", from: "architects-designers" })} variant="secondary">
            Request specification assistance
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

function Installers() {
  return (
    <>
      <h2 className="h2 mb-6">Find the document for your model.</h2>
      <LibrarySearch />
      <ButtonLink href={href.heaters()} variant="secondary" className="mt-4">
        Compare systems
      </ButtonLink>
      <h3 className="h3 mb-4 mt-12">Mounting options</h3>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {mountValues.map((value) => (
          <li key={value}>
            <MountingTile value={value} showTrade />
          </li>
        ))}
      </ul>
    </>
  );
}

function Integrators() {
  return (
    <>
      <h2 className="h2 mb-6">Platforms and panel interfaces</h2>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {platforms.map((platform) => (
          <li key={platform} className="flex min-h-24 items-center justify-center border border-line bg-white p-4 text-center font-medium">
            {platform}
          </li>
        ))}
      </ul>
      <div className="mt-10 overflow-x-auto" role="region" aria-label="Control panel comparison" tabIndex={0}>
        <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
          <caption className="mb-3 text-left">
            Home Management compared with Universal <IllustrativeTag />
          </caption>
          <thead>
            <tr className="border-b border-ink">
              <td className="p-3" />
              {panelComparison.columns.map((column, index) => (
                <th key={column} scope="col" className="p-3">
                  <Link href={href.control(index === 0 ? "home-management-systems" : "universal-control-packages")} className="underline underline-offset-4">
                    {column}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {panelComparison.rows.map(([label, ...cells]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="p-3 font-medium">
                  {label}
                </th>
                {cells.map((cell, index) => (
                  <td key={index} className="p-3">
                    {cell} {/\d/.test(cell) && <IllustrativeTag />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Builders() {
  return (
    <>
      <h2 className="h2 mb-6">Choose how to plan it</h2>
      <ul className="grid gap-6 md:grid-cols-2">
        <li className="flex flex-col items-start border border-line bg-white p-6">
          <h3 className="h3">We plan it with you</h3>
          <p className="mb-6 mt-2 text-muted">Send drawings and our team proposes positions, mounting and controls.</p>
          <ButtonLink href={href.freeHeatingPlan()} className="mt-auto">
            Free Heating Plan
          </ButtonLink>
        </li>
        <li className="flex flex-col items-start border border-line bg-white p-6">
          <h3 className="h3">Plan it yourself</h3>
          <p className="mb-6 mt-2 text-muted">Try heater positions in your own layout.</p>
          <ButtonLink href={href.designAssist()} variant="secondary" className="mt-auto">
            Design Assist
          </ButtonLink>
        </li>
      </ul>
      <h3 className="h3 mb-4 mt-12">Mounting options and clearances</h3>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {mounting.map((option) => (
          <li key={option.value}>
            <MountingTile
              value={option.value}
              showTrade
              note={
                <span className="mt-2 block border-t border-line pt-2 text-sm">
                  {option.clearance} <IllustrativeTag />
                </span>
              }
            />
          </li>
        ))}
      </ul>
    </>
  );
}

function Dealers() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <h2 className="h2">Start a partnership conversation.</h2>
        <p className="mt-3">Tell us about your business and market. Our channel team follows up.</p>
      </div>
      <div className="bg-white lg:col-span-7 lg:col-start-6">
        <PartnershipForm />
      </div>
    </div>
  );
}

export const roleTools: Record<RoleSlug, { name: string; Component: () => React.ReactNode }> = {
  "architects-designers": { name: "Design Assist preview", Component: Architects },
  "installers-electricians": { name: "Library search and mounting", Component: Installers },
  "smart-home-integrators": { name: "Platforms and comparison", Component: Integrators },
  builders: { name: "Planning paths and clearances", Component: Builders },
  "dealers-distributors": { name: "Partnership inquiry", Component: Dealers },
};
