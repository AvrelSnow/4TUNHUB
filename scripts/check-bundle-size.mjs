#!/usr/bin/env node
/**
 * R3 — JS budget gate. Run AFTER `next build`.
 * Measures gzipped client JS in .next/static/chunks and fails (exit 1)
 * if the total or the largest chunk exceeds performance-budgets.json.
 *
 * Turbopack's build manifest is sparse for the App Router, so we gate on
 * total + largest-chunk gzipped size — stable and tool-agnostic — rather
 * than fragile per-route mapping.
 *
 * The 3D viewer (three.js and its model decoder) has a budget of its own: it
 * downloads only when someone opens a 3D view. The gate also fails if a page
 * asks for it in its HTML, because then every visitor would pay for it.
 *
 * The machine school (its player, its lessons and their French) is counted
 * the same way: it downloads only on /academy/learn, after the page is shown.
 *
 *   node scripts/check-bundle-size.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const CHUNKS_DIR = join(ROOT, ".next", "static", "chunks");
const budgets = JSON.parse(
  readFileSync(join(ROOT, "performance-budgets.json"), "utf8"),
).clientJs;

function walk(dir) {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else if (entry.name.endsWith(".js")) out.push(p);
  }
  return out;
}

let files;
try {
  files = walk(CHUNKS_DIR);
} catch {
  console.error("✗ No build found at .next/static/chunks — run `next build` first.");
  process.exit(1);
}

const kb = (bytes) => bytes / 1024;
let total = 0;
let total3D = 0;
let totalSchool = 0;
let largest = { name: "", gz: 0 };
const onDemand = [];

for (const file of files) {
  const source = readFileSync(file);
  const gz = gzipSync(source).length;
  const name = file.split(/[\\/]/).pop();
  if (/WebGLRenderer|MeshoptDecoder/.test(source.toString("utf8"))) {
    total3D += gz;
    onDemand.push(name);
    continue;
  }
  // A sentence of the lessons, one of the player and one of the French.
  if (/The generator can give|4tunhub-academy-|Les vraies pièces|frameproof/.test(source.toString("utf8"))) {
    totalSchool += gz;
    onDemand.push(name);
    continue;
  }
  total += gz;
  if (gz > largest.gz) largest = { name, gz };
}

const PAGES_DIR = join(ROOT, ".next", "server", "app");
const pages = readdirSync(PAGES_DIR, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
const eager = pages.filter((f) => {
  const html = readFileSync(join(PAGES_DIR, f), "utf8");
  return onDemand.some((name) => html.includes(name));
});

const totalKB = kb(total);
const largestKB = kb(largest.gz);

const rows = [
  {
    metric: "Client JS, every page (gzip)",
    value: totalKB,
    budget: budgets.totalGzipKB,
  },
  {
    metric: "3D viewer, on demand (gzip)",
    value: kb(total3D),
    budget: budgets.viewer3dGzipKB,
  },
  {
    metric: "Machine school, on demand",
    value: kb(totalSchool),
    budget: budgets.schoolGzipKB,
  },
  {
    metric: "Largest chunk (gzip)",
    value: largestKB,
    budget: budgets.largestChunkGzipKB,
  },
];

let failed = false;
console.log("\n  Performance budget — client JS\n");
for (const r of rows) {
  const ok = r.value <= r.budget;
  if (!ok) failed = true;
  const pct = ((r.value / r.budget) * 100).toFixed(0);
  console.log(
    `  ${ok ? "✓" : "✗"} ${r.metric.padEnd(28)} ${r.value.toFixed(1).padStart(7)} KB / ${String(r.budget).padStart(3)} KB budget  (${pct}%)`,
  );
}
console.log(`\n  ${files.length} chunks · largest: ${largest.name}\n`);

if (eager.length) {
  console.error(`✗ The 3D viewer or the school is in the HTML of ${eager.length} page(s), e.g. ${eager[0]}. Load it with import() on demand.\n`);
  process.exit(1);
}
console.log(`  ✓ None of the ${pages.length} prebuilt pages asks for the 3D viewer or the school up front.\n`);

if (failed) {
  console.error("✗ Bundle exceeds budget. Trim JS or justify a budget bump in performance-budgets.json.\n");
  process.exit(1);
}
console.log("✓ Within budget.\n");
