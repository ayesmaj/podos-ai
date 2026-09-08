/**
 * gen-lastmod.mjs — write a route -> last-content-change date map for the sitemap.
 *
 * WHY: sitemap.ts used `lastModified: new Date()`, so all 43 URLs carried
 * the same build timestamp. Google only uses <lastmod> when the value is
 * "consistently and verifiably accurate" — a build stamp claims every page
 * changed at the same instant, which is false, so the signal gets discounted
 * and the site loses a real crawl-prioritisation lever.
 *
 * The date comes from the last git commit that touched the page's own file,
 * which is genuinely when its content last changed.
 *
 * Generated at authoring time and COMMITTED, not computed during the build:
 * Vercel clones shallowly, so `git log` in CI cannot see full history.
 *
 * Run after changing page content:
 *   node scripts/gen-lastmod.mjs
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src", "data", "route-lastmod.json");

/** Parse the route paths out of the registry without a TS build step. */
const siteTs = readFileSync(path.join(ROOT, "src", "lib", "seo", "site.ts"), "utf8");
const routes = [...siteTs.matchAll(/path:\s*"([^"]+)"/g)].map((m) => m[1]);

if (routes.length === 0) {
  console.error("No routes found in src/lib/seo/site.ts — aborting rather than writing an empty map.");
  process.exit(1);
}

/** "/engineering/foo" -> src/app/engineering/foo/page.tsx ; "/" -> src/app/page.tsx */
const fileFor = (route) =>
  path.join(ROOT, "src", "app", route === "/" ? "" : route.slice(1), "page.tsx");

const lastCommitISO = (file) => {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
};

const map = {};
const missing = [];
const uncommitted = [];

for (const route of routes) {
  const file = fileFor(route);
  if (!existsSync(file)) {
    missing.push(route);
    continue;
  }
  const iso = lastCommitISO(file);
  if (iso) map[route] = iso;
  else uncommitted.push(route);
}

writeFileSync(OUT, JSON.stringify(map, null, 2) + "\n", "utf8");

const distinct = new Set(Object.values(map)).size;
console.log(`Wrote ${Object.keys(map).length} routes to src/data/route-lastmod.json`);
console.log(`Distinct dates: ${distinct}${distinct <= 1 ? "  <-- still uniform, check git history" : ""}`);
if (missing.length) console.log(`No page.tsx (skipped): ${missing.join(", ")}`);
if (uncommitted.length) console.log(`Not yet committed (will fall back to build date): ${uncommitted.join(", ")}`);
