/** Placeholder videos. No media is attached in the prototype. */
import type { Video } from "@/lib/types";

export const videoTopics = [
  { value: "installation", label: "Installation" },
  { value: "products", label: "Products" },
  { value: "projects", label: "Projects" },
  { value: "controls", label: "Controls" },
] as const;

export const videoAudiences = [
  { value: "homeowner", label: "Homeowners" },
  { value: "pro", label: "Professionals" },
] as const;

const video = (
  id: string,
  title: string,
  topic: Video["topic"],
  audience: Video["audience"],
  length: string,
  summary: string,
): Video => ({ id, title, topic, audience, length, summary });

export const videos: Video[] = [
  video("recessed-install", "Framing a recessed heater opening", "installation", "pro", "6:10", "Cavity, clearances, and frame placement."),
  video("wiring-dual", "Wiring a dual element heater", "installation", "pro", "5:25", "A walkthrough of the wiring diagram."),
  video("panel-setup", "Setting up a control panel", "controls", "pro", "7:40", "Zones, inputs, and checks before power."),
  video("series-overview", "Choosing between heater series", "products", "homeowner", "3:15", "Profiles, mounting, and elements compared."),
  video("mounting-options", "Six ways to mount", "products", "pro", "4:05", "Where each mounting option makes sense."),
  video("home-controls", "Using your wall control", "controls", "homeowner", "2:20", "Adjusting output and zones at home."),
  video("courtyard-tour", "Courtyard dining concept tour", "projects", "homeowner", "2:55", "A walk through a sample project."),
  video("venue-tour", "Zoned heating on a concourse", "projects", "pro", "4:30", "How a sample venue plans operation."),
  video("care", "Caring for your heater", "installation", "homeowner", "3:00", "Cleaning and seasonal checks."),
];
