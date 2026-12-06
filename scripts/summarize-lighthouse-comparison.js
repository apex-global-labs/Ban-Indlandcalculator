import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

export const ROUTES = ["homepage", "area-converter", "polygon-area", "plot-perimeter"];
export const VIEWPORTS = ["mobile", "desktop"];
export const TARGETS = ["baseline", "candidate"];
export const SAMPLES = [1, 2, 3];
const METRICS = [
  ["lcp", "largest-contentful-paint", "LCP", "ms"],
  ["tbt", "total-blocking-time", "TBT", "ms"],
  ["cls", "cumulative-layout-shift", "CLS", ""]
];

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function keyOf(target, route, viewport) {
  return [target, route, viewport].join("/");
}

export async function summarizeReports(directory) {
  const files = (await readdir(directory)).filter(name => name.endsWith(".report.json"));
  const expected = new Set();
  const samples = new Map();

  for (const target of TARGETS) for (const route of ROUTES) for (const viewport of VIEWPORTS) {
    for (const sample of SAMPLES) expected.add(`${target}-${route}-${viewport}-s${sample}.report.json`);
  }

  const missing = [...expected].filter(name => !files.includes(name));
  const unexpected = files.filter(name => !expected.has(name));
  if (missing.length || unexpected.length) {
    throw new Error(`Expected exactly 48 Lighthouse JSON reports; missing: ${missing.join(", ") || "none"}; unexpected: ${unexpected.join(", ") || "none"}`);
  }

  for (const name of expected) {
    const match = /^(baseline|candidate)-(homepage|area-converter|polygon-area|plot-perimeter)-(mobile|desktop)-s([123])\.report\.json$/.exec(name);
    if (!match) throw new Error(`Invalid Lighthouse report filename: ${name}`);
    const [, target, route, viewport, sample] = match;
    const report = JSON.parse(await readFile(join(directory, name), "utf8"));
    const metricValues = {};
    for (const [key, auditId] of METRICS) {
      const value = report.audits?.[auditId]?.numericValue;
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        throw new Error(`${name}: missing or invalid numericValue for ${auditId}`);
      }
      metricValues[key] = value;
    }
    const key = keyOf(target, route, viewport);
    if (!samples.has(key)) samples.set(key, []);
    samples.get(key).push({ sample: Number(sample), ...metricValues });
  }

  const rows = [];
  for (const route of ROUTES) for (const viewport of VIEWPORTS) {
    const baseline = samples.get(keyOf("baseline", route, viewport)).sort((a,b)=>a.sample-b.sample);
    const candidate = samples.get(keyOf("candidate", route, viewport)).sort((a,b)=>a.sample-b.sample);
    if (baseline.length !== 3 || candidate.length !== 3) throw new Error(`Incomplete paired samples for ${route}/${viewport}`);
    const row = { route, viewport };
    for (const metric of ["lcp", "tbt", "cls"]) {
      row[`baseline_${metric}`] = median(baseline.map(item => item[metric]));
      row[`candidate_${metric}`] = median(candidate.map(item => item[metric]));
      row[`delta_${metric}`] = row[`candidate_${metric}`] - row[`baseline_${metric}`];
    }
    rows.push(row);
  }
  return { reportCount: files.length, sampleCountPerPair: 3, rows };
}

function display(value, metric) {
  const digits = metric === "cls" ? 4 : 1;
  return value.toFixed(digits);
}

export function renderMarkdown(summary) {
  const lines = [
    "# Lighthouse median comparison",
    "",
    `- JSON reports validated: **${summary.reportCount}/48**`,
    "- Method: median of three same-runner samples for each route, viewport and target",
    "- Delta = candidate median − baseline median; positive values mean the metric increased",
    "- Lab data only; not field Core Web Vitals",
    "",
    "| Route | Viewport | LCP baseline → candidate (ms) | Δ LCP | TBT baseline → candidate (ms) | Δ TBT | CLS baseline → candidate | Δ CLS |",
    "|---|---|---:|---:|---:|---:|---:|---:|"
  ];
  for (const row of summary.rows) {
    lines.push(`|${row.route}|${row.viewport}|${display(row.baseline_lcp,"lcp")} → ${display(row.candidate_lcp,"lcp")}|${display(row.delta_lcp,"lcp")}|${display(row.baseline_tbt,"tbt")} → ${display(row.candidate_tbt,"tbt")}|${display(row.delta_tbt,"tbt")}|${display(row.baseline_cls,"cls")} → ${display(row.candidate_cls,"cls")}|${display(row.delta_cls,"cls")}|`);
  }
  lines.push("", "Interpretation: lower LCP, TBT and CLS are generally preferable. Review route-level deltas together; do not infer a field-performance regression from one lab run.");
  return lines.join("\n") + "\n";
}

async function main() {
  const directory = resolve(process.argv[2] || "lighthouse-pr-reports");
  const summary = await summarizeReports(directory);
  await writeFile(join(directory, "median-summary.json"), JSON.stringify(summary, null, 2) + "\n");
  await writeFile(join(directory, "median-summary.md"), renderMarkdown(summary));
  process.stdout.write(renderMarkdown(summary));
}

if (process.argv[1] && import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
