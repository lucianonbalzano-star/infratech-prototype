import type { ControlSlug, HeaterSlug } from "@/lib/routes";
import type { Feature } from "@/content/heaters";

export const controlTypes = ["Smart", "Smart Plus", "Simple Plus", "Value", "Timer", "Switches", "Custom"] as const;
export type ControlType = (typeof controlTypes)[number];

export const integrations = [
  { value: "control4", label: "Control4" },
  { value: "crestron", label: "Crestron" },
  { value: "lutron", label: "Lutron" },
  { value: "savant", label: "Savant" },
  { value: "voice", label: "Voice" },
] as const;
export type Integration = (typeof integrations)[number]["value"];

export type Control = {
  slug: ControlSlug;
  name: string;
  type: ControlType;
  integrations: Integration[];
  summary: string;
  compatibleHeaters: HeaterSlug[];
  detail: { title: string; body: string; overview: string; features: Feature[] };
};

const allHeaters: HeaterSlug[] = ["sl-series", "c-cd-series", "w-wd-series", "motif-collection", "comfort-garage-heater"];
const patioHeaters: HeaterSlug[] = ["sl-series", "c-cd-series", "w-wd-series", "motif-collection"];
const everyPlatform: Integration[] = ["control4", "crestron", "lutron", "savant"];

function control(
  slug: ControlSlug,
  name: string,
  type: ControlType,
  integrationList: Integration[],
  compatibleHeaters: HeaterSlug[],
  summary: string,
  title: string,
  interfaceText: string,
  zoneText: string,
): Control {
  return {
    slug,
    name,
    type,
    integrations: integrationList,
    compatibleHeaters,
    summary,
    detail: {
      title,
      body: `${summary} Our team confirms loads and wiring for your layout.`,
      overview: `${name} manages electric infrared heating so each area gets the warmth it needs. Our team can confirm heater compatibility, interface, and load requirements before you specify.`,
      features: [
        { title: "Interface", text: interfaceText, image: `Image: ${name} user interface` },
        { title: "Zones", text: zoneText, image: `Image: floor plan showing heating zones for ${name}` },
        { title: "Installation", text: "Installed by a licensed electrician using the project wiring diagram.", image: `Image: ${name} panel with the door open` },
        { title: "Support", text: "Model documents and our technical team are available during design and commissioning.", image: `Image: installer reviewing ${name} documents` },
      ],
    },
  };
}

export const controls: Control[] = [
  control("universal-control-packages", "Universal Control Packages", "Smart", [...everyPlatform, "voice"], patioHeaters,
    "Platform-ready control panels that connect heating to a smart home or building system.",
    "Heat that follows the system you already use.",
    "Accepts signals from home automation platforms and voice assistants.",
    "Scales from one zone to several, each with its own output level."),
  control("home-management-systems", "Home Management Systems", "Smart Plus", everyPlatform, patioHeaters,
    "Zoned control with a dedicated interface for whole-home heating management.",
    "Manage every outdoor zone from one place.",
    "Low-voltage interface for dimming and scheduling through a home platform.",
    "Designed for several independent zones across patios and terraces."),
  control("solid-state-control-packages", "Solid State Control Packages", "Simple Plus", ["control4", "lutron", "voice"], patioHeaters,
    "Variable output control in a straightforward wall-mounted package.",
    "Set the heat level the moment calls for.",
    "A wall control with variable output, with optional platform connection.",
    "Suits one or two zones where simple adjustment matters."),
  control("value-controls", "Value Controls", "Value", [], allHeaters,
    "An attainable way to adjust heat output for a single area.",
    "Simple adjustment for one comfortable area.",
    "A manual wall dial for output adjustment.",
    "One control per zone."),
  control("enhanced-timer-package", "Enhanced Timer Package", "Timer", [], allHeaters,
    "Timed operation so heat switches off when the evening winds down.",
    "Set the time and enjoy the evening.",
    "A countdown timer with a clear on and off state.",
    "Useful for shared patios, guest areas and work bays."),
  control("simple-on-off-switches", "Simple On/Off Switches", "Switches", [], allHeaters,
    "A direct switch for turning a heater on and off.",
    "One switch, warmth where you need it.",
    "A rated on and off switch.",
    "One switch per circuit."),
  control("duplex-stack-switches", "Duplex/Stack Switches", "Switches", [], ["c-cd-series", "w-wd-series", "motif-collection"],
    "Stacked switches for running dual element heaters at different levels.",
    "Two elements, your choice of warmth.",
    "Separate switches for each element, mounted in one stack.",
    "Gives dual element heaters two levels of output."),
  control("inf-input-regulators", "INF Input Regulators", "Value", [], ["c-cd-series", "w-wd-series", "comfort-garage-heater"],
    "Cycling regulators that adjust average heat output with a single dial.",
    "Turn the dial to fit the weather.",
    "A dial that cycles power to adjust average output.",
    "One regulator per element or circuit."),
  control("custom-controls", "Custom Controls", "Custom", [...everyPlatform, "voice"], allHeaters,
    "Control panels engineered around the zones and operation of your project.",
    "Control designed around your project.",
    "Specified with your integrator or electrical designer.",
    "Built for venues and homes with many zones or unusual loads."),
];

const hms = controls.find((c) => c.slug === "home-management-systems");
if (hms) {
  hms.detail.body =
    "Set the warmth for the patio, terrace, and outdoor kitchen from one interface, or through your smart home platform. Our team confirms loads and wiring for your layout.";
  hms.detail.overview =
    "Home Management Systems manage electric infrared heating so each area gets the warmth it needs. Our team can confirm heater compatibility, interface, and load requirements before you specify.";
}

export const getControl = (slug: string) => controls.find((c) => c.slug === slug);
