/**
 * Crawls the production build: every route in lib/routes.ts plus every internal link found.
 * Fails on a link that does not resolve, a "#" link, a missing anchor, or a deep link
 * parameter value that the destination does not understand. Run `npm run build` first.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  applicationSlugs,
  audienceValues,
  automotiveSlugs,
  BIM_CAD_REVIT,
  controlSlugs,
  docTypeValues,
  heaterSlugs,
  mountValues,
  roleSlugs,
  routes,
} from "../lib/routes.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
if (!existsSync(join(root, ".next", "BUILD_ID"))) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

const products = [...heaterSlugs, ...controlSlugs, ...automotiveSlugs];
const wattages = ["1500", "2000", "3000", "4000", "6000"];
const roles = [...roleSlugs];

/** path -> param -> allowed values (null means free text). Mirrors brief section 7. */
const params = {
  "/products/heaters": { mount: [...mountValues], elements: ["single", "dual"], watts: wattages },
  "/products/controls": { type: null, integration: null },
  "/products/automotive": { use: null },
  "/planning/design-assist": { series: products, watts: wattages },
  "/planning/free-heating-plan": { series: products },
  "/professionals/submittal-builder": { series: products },
  "/contact/expert": { product: products, audience: [...audienceValues], from: [...applicationSlugs, ...roles] },
  "/resources/technical-library": { product: products, type: [...docTypeValues, BIM_CAD_REVIT], audience: roles, q: null },
  "/support/contact": { product: products, doc: null },
  "/projects": { product: products, application: [...applicationSlugs] },
  "/resources/videos": { audience: ["pro", "homeowner"] },
  "/search": { q: null },
};

const freePort = () =>
  new Promise((resolve) => {
    const probe = createServer();
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

const port = await freePort();
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "start", "-p", String(port), "-H", "127.0.0.1"], {
  cwd: root,
  stdio: "ignore",
});

const errors = new Set();
const pages = new Map(); // path -> { status, ids }
const links = []; // { from, to }

const decode = (value) => value.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');

async function waitForServer() {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      await fetch(origin);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error("Server did not start");
}

async function load(path) {
  const response = await fetch(origin + path);
  const html = (await response.text()).replace(/<script\b[\s\S]*?<\/script>/g, "");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(path, { status: response.status, ids });
  for (const match of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) links.push({ from: path, to: decode(match[1]) });
  return response.status;
}

try {
  await waitForServer();
  const queue = routes.map((r) => r.path);
  const seen = new Set(queue);
  let processed = 0;

  while (queue.length) {
    const path = queue.shift();
    const status = await load(path);
    if (status !== 200) errors.add(`${path} returned ${status}`);
    for (; processed < links.length; processed++) {
      const { from, to } = links[processed];
      if (to === "" || to === "#") {
        errors.add(`${from}: empty or "#" link`);
        continue;
      }
      if (!to.startsWith("/") && !to.startsWith("#")) continue; // external or mailto
      const url = new URL(to, origin + from);
      if (!seen.has(url.pathname)) {
        seen.add(url.pathname);
        queue.push(url.pathname);
      }
    }
  }

  const registered = new Set(routes.map((r) => r.path));
  for (const route of routes) {
    for (const anchor of route.anchors ?? []) {
      if (!pages.get(route.path)?.ids.has(anchor)) errors.add(`${route.path}: missing anchor #${anchor}`);
    }
  }

  for (const { from, to } of links) {
    if (!to.startsWith("/") && !to.startsWith("#")) continue;
    const url = new URL(to, origin + from);
    const target = pages.get(url.pathname);
    if (!target || target.status !== 200) {
      errors.add(`${from}: broken link ${to}`);
      continue;
    }
    if (!registered.has(url.pathname) && url.pathname !== "/_components") {
      errors.add(`${from}: link to ${url.pathname}, which is not in the route registry`);
    }
    if (url.hash && !target.ids.has(url.hash.slice(1))) errors.add(`${from}: missing anchor in ${to}`);
    for (const [key, value] of url.searchParams) {
      if (key === "annotate") continue;
      const allowed = params[url.pathname]?.[key];
      if (allowed === undefined) errors.add(`${from}: ${url.pathname} does not read "${key}" (${to})`);
      else if (allowed && !value.split(",").every((v) => allowed.includes(v))) errors.add(`${from}: invalid ${key} value in ${to}`);
    }
  }

  const internal = links.filter((l) => l.to.startsWith("/") || l.to.startsWith("#"));
  const unique = new Set(internal.map((l) => l.to));
  console.log(`Checked ${pages.size} pages, ${internal.length} internal links (${unique.size} unique).`);
} finally {
  server.kill();
}

if (errors.size) {
  console.error(`\n${errors.size} problem(s):`);
  for (const error of [...errors].slice(0, 80)) console.error(`  - ${error}`);
  process.exit(1);
}
console.log("All internal links resolve.");
