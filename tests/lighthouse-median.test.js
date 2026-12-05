import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { summarizeReports, renderMarkdown, ROUTES, VIEWPORTS, TARGETS, SAMPLES } from "../scripts/summarize-lighthouse-comparison.js";

async function makeReports(directory) {
  for (const target of TARGETS) for (const route of ROUTES) for (const viewport of VIEWPORTS) {
    for (const sample of SAMPLES) {
      const offset = target === "candidate" ? 10 : 0;
      const report = { audits: {
        "largest-contentful-paint": { numericValue: 1000 + sample * 10 + offset },
        "total-blocking-time": { numericValue: 20 + sample + offset },
        "cumulative-layout-shift": { numericValue: 0.01 * sample + offset / 1000 }
      }};
      const name = `${target}-${route}-${viewport}-s${sample}.report.json`;
      await writeFile(join(directory, name), JSON.stringify(report));
    }
  }
}

test("Lighthouse summarizer validates 48 reports and computes paired medians", async () => {
  const directory = await mkdtemp(join(tmpdir(), "lighthouse-median-"));
  try {
    await makeReports(directory);
    const summary = await summarizeReports(directory);
    assert.equal(summary.reportCount, 48);
    assert.equal(summary.rows.length, 8);
    const homepage = summary.rows.find(row => row.route === "homepage" && row.viewport === "mobile");
    assert.equal(homepage.baseline_lcp, 1020);
    assert.equal(homepage.candidate_lcp, 1030);
    assert.equal(homepage.delta_lcp, 10);
    assert.equal(homepage.baseline_tbt, 22);
    assert.equal(homepage.candidate_tbt, 32);
    assert.ok(Math.abs(homepage.baseline_cls - 0.02) < 1e-12);
    assert.match(renderMarkdown(summary), /validated: \*\*48\/48\*\*/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("Lighthouse summarizer fails closed when a report is missing", async () => {
  const directory = await mkdtemp(join(tmpdir(), "lighthouse-missing-"));
  try {
    await makeReports(directory);
    const missing = join(directory, "candidate-homepage-mobile-s3.report.json");
    const { unlink } = await import("node:fs/promises");
    await unlink(missing);
    await assert.rejects(summarizeReports(directory), /Expected exactly 48 Lighthouse JSON reports/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("Lighthouse summarizer rejects missing metric values", async () => {
  const directory = await mkdtemp(join(tmpdir(), "lighthouse-invalid-"));
  try {
    await makeReports(directory);
    await writeFile(join(directory, "baseline-homepage-mobile-s1.report.json"), JSON.stringify({ audits: {} }));
    await assert.rejects(summarizeReports(directory), /missing or invalid numericValue/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
