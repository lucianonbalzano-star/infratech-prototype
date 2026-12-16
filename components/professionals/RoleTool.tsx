import Link from "next/link";
import { LibrarySearch } from "@/components/professionals/LibrarySearch";
import { PartnershipForm } from "@/components/professionals/InquiryForms";
import { CoastNote, MountingTile } from "@/components/Mounting";
import { ButtonLink, IllustrativeTag } from "@/components/ui";
import { mounting } from "@/content/mounting";
import { panelComparison, platforms } from "@/content/professionals";
import { href, mountValues, type RoleSlug } from "@/lib/routes";

const phases = [
  {
    phase: "Concept design",
    question: "Can heating work in this design?",
    content: "Built projects, design guides, and the complimentary AIA course.",
    link: { label: "See built projects", href: href.projects() },
  },
  {
    phase: "Schematic design",
    question: "Where do heaters go, and what do they cover?",
    content: "BIM and CAD files to place in early drawings, plus placement and heat coverage in Design Assist.",
    link: { label: "Download BIM, CAD & Revit", href: href.library({ type: "bim-cad-revit", audience: "designers" }) },
    second: { label: "Open Design Assist", href: href.designAssist() },
  },
  {
    phase: "Design development",
    question: "Does it coordinate with the ceiling plan?",
    content: "Coordinate heaters with lighting, fans, sprinklers, and structure on the reflected ceiling plan, along with controls and electrical.",
    link: { label: "Mounting and placement guide", href: href.library({ type: "design-guide", audience: "designers" }) },
    second: { label: "Compare controls", href: href.controls() },
  },
  {
    phase: "Construction documents",
    question: "Do I have everything for the drawing set?",
    content: "3-part specifications, spec sheets, drawings, and Revit families by model.",
    link: { label: "Download 3-part specs", href: href.library({ type: "three-part-spec", audience: "designers" }) },
  },
  {
    phase: "Bidding",
    question: "Can the owner and contractor validate the selection?",
    content: "Complete specs and a submittal package the project team can review.",
    link: { label: "Build a submittal", href: href.submittalBuilder() },
  },
];

const fit = [
  { condition: "Flat ceiling, flush finish", mount: "Flush Mount", note: "Needs a 7-in ceiling cavity." },
  { condition: "Sloped or vaulted ceiling", mount: "Ceiling Mount or Drop Pole Mount", note: "Flush Mount is not available on sloped ceilings." },
  { condition: "High or open-beam ceiling", mount: "Drop Pole Mount", note: "Brings the heater down to 8–10 ft." },
  { condition: "No overhead structure", mount: "Wall Mount or Pole Mount", note: "Keep 12 in. of clearance below any ceiling above." },
];

function Designers() {
  return (
    <>
      <h2 className="h2">From concept to bidding.</h2>
      <p className="mt-3 max-w-2xl">What you need at each design phase. Model files and specifications are free to download, with no form.</p>
      <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {phases.map((item, index) => (
          <li key={item.phase} className="flex flex-col border border-line bg-white p-5">
            <p className="text-sm text-muted">
              {index + 1}. {item.phase}
            </p>
            <h3 className="mt-2 font-semibold">{item.question}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{item.content}</p>
            <div className="mt-4 flex flex-col items-start gap-2 text-sm font-medium">
              {[item.link, item.second].filter((l): l is { label: string; href: string } => Boolean(l)).map((l) => (
                <Link key={l.label} href={l.href} className="underline underline-offset-4">
                  {l.label}
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <h2 className="h2">Will it fit the design?</h2>
          <p className="mt-3">Choose the mount from the ceiling you are drawing. If none fits, we’ll work it out with you.</p>
          <ButtonLink href={href.expert({ audience: "trade", from: "designers" })} variant="secondary" className="mt-6">
            Request specification assistance
          </ButtonLink>
        </div>
        <div className="overflow-x-auto lg:col-span-7 lg:col-start-6" role="region" aria-label="Mounting by ceiling condition" tabIndex={0}>
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <caption className="mb-3 text-left">
              Mounting by ceiling condition <IllustrativeTag />
            </caption>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="p-3">Condition</th>
                <th scope="col" className="p-3">Mount</th>
                <th scope="col" className="p-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {fit.map((row) => (
                <tr key={row.condition} className="border-b border-line">
                  <th scope="row" className="p-3 font-medium">{row.condition}</th>
                  <td className="p-3">{row.mount}</td>
                  <td className="p-3 text-muted">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <CoastNote />
        </div>
      </div>
    </>
  );
}

function Installers() {
  return (
    <>
      <h2 className="h2 mb-6">Find the document for your heater.</h2>
      <LibrarySearch />
      <ButtonLink href={href.heaters()} variant="secondary" className="mt-4">
        Compare systems
      </ButtonLink>
      <h3 className="h3 mb-4 mt-12">Mounting options</h3>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {mountValues.map((value) => (
          <li key={value}>
            <MountingTile value={value} showTrade />
          </li>
        ))}
      </ul>
      <CoastNote />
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
          <h3 className="h3">Have our team plan it for you</h3>
          <p className="mb-6 mt-2 text-muted">Send drawings and our team proposes positions, mounting, and controls.</p>
          <ButtonLink href={href.freeHeatingPlan()} className="mt-auto">
            Complimentary heating plan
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
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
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
      <CoastNote variant="build" />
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
  designers: { name: "Design phases and fit", Component: Designers },
  "installers-electricians": { name: "Library search and mounting", Component: Installers },
  "smart-home-integrators": { name: "Platforms and comparison", Component: Integrators },
  builders: { name: "Planning paths and clearances", Component: Builders },
  "dealers-distributors": { name: "Partnership inquiry", Component: Dealers },
};
