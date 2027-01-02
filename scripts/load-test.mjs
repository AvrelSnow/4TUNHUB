// Local load test: `npm run build`, `npx next start -p 3210`, then
//   node scripts/load-test.mjs [http://localhost:3210]
// Visitors arrive at a fixed rate whether or not the site keeps up, as real
// ones do. Each opens five pages, one second apart. About one minute in all.
// It says whether our code holds, not what the hosting can carry.
import { cpus, freemem } from "node:os";

const base = new URL(process.argv[2] ?? "http://localhost:3210");
// Netlify forbids load tests, and one would spend the credits that keep the
// site online: this script only ever talks to this computer.
if (!["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) {
  console.error("Refused: this test runs against localhost only.");
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const refuse = (why) => {
  console.error(`Refused: ${why}`);
  process.exit(2);
};
// On 2026-12-29 a run beside two video renders measured the full computer, not
// the site: prebuilt pages took 2.7 s. Close heavy programs first.
const cpu = () =>
  cpus().reduce((sum, { times: t }) => [sum[0] + t.idle, sum[1] + t.idle + t.user + t.sys + t.irq + t.nice], [0, 0]);
const before = cpu();
await sleep(2000);
const after = cpu();
const busy = 100 * (1 - (after[0] - before[0]) / (after[1] - before[1]));
const freeGb = freemem() / 1024 ** 3;
if (busy > 40 || freeGb < 2) {
  refuse(`processor ${busy.toFixed(0)} % busy, ${freeGb.toFixed(1)} GB free. A fair result needs under 40 % and 2 GB.`);
}
await fetch(new URL("/en", base), { signal: AbortSignal.timeout(10_000) }).catch(() =>
  refuse(`nothing answers at ${base.origin}. Start the site first.`),
);

const JOURNEY = ["/", "/en/academy", "/en/academy/learn", "/en/projects/pedal-power-charger", "/en/waitlist?track=lab"];
// The plan's campaign spike is 1,000 arrivals in 10 minutes: 1.67 a second.
const STAGES = [
  { name: "campaign spike", rate: 1.67, seconds: 12 },
  { name: "10 times the spike", rate: 16.7, seconds: 12 },
  { name: "30 times the spike", rate: 50, seconds: 12 },
];
const pct = (sorted, p) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? 0;

async function visit(out) {
  for (const path of JOURNEY) {
    const start = performance.now();
    let ok = false;
    try {
      const res = await fetch(new URL(path, base), {
        headers: { "accept-language": "en" },
        signal: AbortSignal.timeout(10_000),
      });
      ok = res.ok && (await res.text()).includes("</html>");
    } catch {
      // counted as an error below
    }
    out.push({ path, ok, ms: performance.now() - start });
    await sleep(1000);
  }
}

let failed = false;
for (const { name, rate, seconds } of STAGES) {
  const out = [];
  const visits = [];
  const start = performance.now();
  for (let i = 0; i < rate * seconds; i++) {
    await sleep(Math.max(0, start + (i * 1000) / rate - performance.now()));
    visits.push(visit(out));
  }
  await Promise.all(visits);
  const errors = out.filter((r) => !r.ok).length;
  const all = out.map((r) => r.ms).sort((a, b) => a - b);
  console.log(`\n${name}: ${rate} visitors/s, ${out.length} pages, ${errors} errors, p50 ${pct(all, 0.5).toFixed(0)} ms, p95 ${pct(all, 0.95).toFixed(0)} ms, max ${all.at(-1).toFixed(0)} ms`);
  for (const path of JOURNEY) {
    const ms = out.filter((r) => r.path === path).map((r) => r.ms).sort((a, b) => a - b);
    console.log(`  p95 ${pct(ms, 0.95).toFixed(0).padStart(5)} ms  ${path}`);
  }
  // The plan's limits: under 1 % errors, p95 under 500 ms.
  if (errors / out.length >= 0.01 || pct(all, 0.95) >= 500) {
    failed = true;
    break; // a heavier stage would only pile up
  }
}
console.log(failed ? "\nFAILED the plan's limits" : "\nPassed: errors under 1 %, p95 under 500 ms");
process.exitCode = failed ? 1 : 0;
