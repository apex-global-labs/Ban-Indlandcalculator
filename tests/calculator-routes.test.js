import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { buildSite } from "../scripts/build-site.js";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = await mkdtemp(join(tmpdir(), "banind-calculator-preview-"));
await buildSite({ baseUrl: "https://apex-global-labs.github.io/Ban-Indlandcalculator/", outputDir: root });
after(async () => rm(root, { recursive: true, force: true }));
const fixtures = [
  {
    slug: "area-converter",
    tool: "converter",
    inputs: { amount: "1" },
    selects: { from: "acre", to: "sqft" },
    expected: "43560",
    unit: "ft²"
  },
  {
    slug: "rectangle-area",
    tool: "rectangle",
    inputs: { length: "12", width: "5" },
    expected: "60",
    unit: "m²"
  },
  {
    slug: "triangle-area",
    tool: "triangle",
    inputs: { base: "10", height: "8" },
    expected: "40",
    unit: "m²"
  },
  {
    slug: "quadrilateral-area",
    tool: "quadrilateral",
    inputs: { a: "5", b: "5", c: "5", d: "5", diagonal: "6" },
    expected: "24",
    unit: "m²"
  },
  {
    slug: "ownership-share",
    tool: "ownership",
    inputs: { totalArea: "1000", numerator: "1", denominator: "4" },
    expected: "250",
    unit: "m²"
  },
  {
    slug: "polygon-area",
    tool: "polygon",
    inputs: {
      x1: "0", y1: "0",
      x2: "4", y2: "0",
      x3: "4", y3: "3",
      x4: "0", y4: "3"
    },
    expected: "12",
    unit: "m²"
  },
  {
    slug: "plot-perimeter",
    tool: "perimeter",
    inputs: { side1: "20", side2: "15", side3: "20", side4: "15" },
    expected: "70",
    unit: "m"
  },
  {
    slug: "rect-perimeter",
    tool: "rectPerimeter",
    inputs: { length: "20", width: "10" },
    expected: "60",
    unit: "m"
  },
  {
    slug: "plot-price-comparison",
    tool: "plotPrice",
    inputs: { areaA: "100", priceA: "500000", areaB: "200", priceB: "800000" },
    expected: "5000",
    unit: "/m²"
  },
  {
    slug: "map-scale",
    tool: "mapScale",
    inputs: { mapLength: "2", scaleDenominator: "50000" },
    expected: "1000",
    unit: "m"
  },
  { slug: "circle-area", tool: "circleArea", inputs: { radius: "7" }, expected: "153.938040026", unit: "m²" },
  { slug: "trapezoid-area", tool: "trapezoidArea", inputs: { parallelSideA: "10", parallelSideB: "6", height: "4" }, expected: "32", unit: "m²" },
  { slug: "multi-plot-area", tool: "multiPlotArea", inputs: { plotArea1: "100", plotArea2: "250" }, expected: "350", unit: "m²" }
];

function normalizedNumber(text) {
  const ascii = String(text).replace(/[০-৯]/g, digit => String("০১২৩৪৫৬৭৮৯".indexOf(digit))).replace(/[०-९]/g, digit => String("०१२३४५६७८९".indexOf(digit)));
  const compact = ascii.replace(/,/g, "");
  const match = compact.match(/-?\d+(?:\.\d+)?/);
  return match?.[0] ?? "";
}

test("all thirteen calculators calculate known answers on every Bengali and English dedicated route", async t => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = pathname === "/" ? "index.html" : (pathname.startsWith("/") ? pathname.slice(1) : pathname) + (pathname.endsWith("/") ? "index.html" : "");
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      let body = await readFile(filePath);
      if (extname(filePath) === ".html") body = Buffer.from(body.toString("utf8").replaceAll("https://apex-global-labs.github.io/Ban-Indlandcalculator/", "http://" + req.headers.host + "/"), "utf8");
      const extension = extname(filePath);
      const mime = extension === ".html" ? "text/html; charset=utf-8" :
        extension === ".css" ? "text/css; charset=utf-8" :
        extension === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  if (!browserType) throw new Error(`Unsupported PLAYWRIGHT_BROWSER: ${process.env.PLAYWRIGHT_BROWSER}`);

  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    const hasBengali = value => [...value].some(character => character.codePointAt(0) >= 0x0980 && character.codePointAt(0) <= 0x09FF);
    const hasHindi = value => [...value].some(character => character.codePointAt(0) >= 0x0900 && character.codePointAt(0) <= 0x097F);

    for (const fixture of fixtures) {
      for (const language of ["bn", "en", "hi"]) {
        const route = language === "bn"
          ? `calculators/${fixture.slug}/`
          : language === "en" ? `en/calculators/${fixture.slug}/` : `hi/calculators/${fixture.slug}/`;
        const response = await page.goto(`${baseUrl}/${route}`);
        assert.equal(response?.status(), 200, `${route} should load`);
        assert.equal(await page.locator("html").getAttribute("lang"), language, `${route} language`);
        assert.equal(await page.locator("body").getAttribute("data-tool"), fixture.tool, `${route} tool binding`);
        assert.ok((await page.locator("#formula-explanation").innerText()).trim().length > 20,
          `${route} should show its formula explanation`);
        assert.ok((await page.locator("#worked-example").innerText()).trim().length > 10,
          `${route} should show a worked example`);
        assert.ok((await page.locator("#faq-answer").innerText()).trim().length > 10,
          `${route} should show its FAQ answer`);

        for (const [name, value] of Object.entries(fixture.inputs)) {
          await page.locator(`#field-${name}`).fill(value);
        }
        for (const [name, value] of Object.entries(fixture.selects || {})) {
          await page.locator(`#field-${name}`).selectOption(value);
        }

        await page.locator('#calculator-form button[type="submit"]').click();
        const result = await page.locator("#result-value").innerText();
        assert.equal(normalizedNumber(result), fixture.expected,
          `${route} expected ${fixture.expected} ${fixture.unit}; got "${result}"`);
        const expectedUnit = fixture.slug === "area-converter" ? (language === "bn" ? "বর্গফুট" : language === "hi" ? "वर्ग फुट" : "Square feet (ft²)") : fixture.unit;
        assert.ok(result.includes(expectedUnit), `${route} should display ${expectedUnit}`);
        assert.equal(normalizedNumber(result), fixture.expected,
          route + " numeric result must be locale-independent");
        assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), false,
          `${route} should enable copy only after a successful calculation`);
      }
    }

    assert.deepEqual(pageErrors, [], "No dedicated calculator route should produce a browser page error");
    t.diagnostic(`Validated ${fixtures.length} calculators × 3 languages = ${fixtures.length * 3} live form/calculation flows in ${process.env.PLAYWRIGHT_BROWSER || "chromium"}.`);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test("all twenty-six bilingual calculator routes validate invalid input and keep result, reset and copy state consistent", async t => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = pathname === "/" ? "index.html" : (pathname.startsWith("/") ? pathname.slice(1) : pathname) + (pathname.endsWith("/") ? "index.html" : "");
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      let body = await readFile(filePath);
      if (extname(filePath) === ".html") body = Buffer.from(body.toString("utf8").replaceAll("https://apex-global-labs.github.io/Ban-Indlandcalculator/", "http://" + req.headers.host + "/"), "utf8");
      const extension = extname(filePath);
      const mime = extension === ".html" ? "text/html; charset=utf-8" :
        extension === ".css" ? "text/css; charset=utf-8" :
        extension === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  if (!browserType) throw new Error(`Unsupported PLAYWRIGHT_BROWSER: ${process.env.PLAYWRIGHT_BROWSER}`);
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async text => { window.__copiedText = text; } }
      });
    });
    const pageErrors = [];
    const hasBengali = value => [...value].some(character => character.codePointAt(0) >= 0x0980 && character.codePointAt(0) <= 0x09FF);
    const hasHindi = value => [...value].some(character => character.codePointAt(0) >= 0x0900 && character.codePointAt(0) <= 0x097F);
    page.on("pageerror", error => pageErrors.push(error.message));

    for (const fixture of fixtures) {
      for (const language of ["bn", "en", "hi"]) {
        const route = language === "bn"
          ? `calculators/${fixture.slug}/`
          : language === "en" ? `en/calculators/${fixture.slug}/` : `hi/calculators/${fixture.slug}/`;
        await page.goto(`${baseUrl}/${route}`);
        assert.equal(await page.locator("html").getAttribute("lang"), language, route);
        const error = page.locator("#form-error");
        const result = page.locator("#result-value");
        const copy = page.locator('#calculator-form [data-action="copy"]');
        const submit = page.locator('#calculator-form button[type="submit"]');

        const fillValid = async () => {
          for (const [name, value] of Object.entries(fixture.inputs)) {
            await page.locator(`#field-${name}`).fill(value);
          }
          for (const [name, value] of Object.entries(fixture.selects || {})) {
            await page.locator(`#field-${name}`).selectOption(value);
          }
        };
        await fillValid();
        await submit.click();
        assert.equal(normalizedNumber(await result.innerText()), fixture.expected, `${route} valid baseline`);
        assert.equal(await copy.isDisabled(), false, `${route} copy enables only after success`);
        assert.equal(await page.locator("#result").getAttribute("aria-live"), "polite");
        assert.equal(await page.locator("#result").getAttribute("role"), "status");
        await page.locator('#calculator-form [data-action="copy"]').click();
        assert.ok(await page.evaluate(() => window.__copiedText?.length > 0), `${route} copies the current result`);

        // Every numeric field is independently required; no earlier result may survive an invalid submission.
        for (const [name, validValue] of Object.entries(fixture.inputs)) {
          const field = page.locator(`#field-${name}`);
          await field.fill("");
          await submit.click();
          assert.ok((await error.innerText()).trim().length > 0, `${route} empty ${name} should show a localized error`);
          assert.equal(await result.innerText(), "—", `${route} empty ${name} clears the old result`);
          assert.equal(await copy.isDisabled(), true, `${route} empty ${name} disables copy`);
          assert.equal(await field.getAttribute("aria-invalid"), "true", `${route} empty ${name} marks the field invalid`);
          assert.equal(await field.getAttribute("aria-describedby"), "form-error");
          if (language === "bn") assert.equal(hasBengali(await error.innerText()), true, `${route} error should be Bengali`);
          else if (language === "hi") assert.equal(hasHindi(await error.innerText()), true, `${route} error should be Hindi`);
          else assert.equal(hasBengali(await error.innerText()), false, `${route} error should be English`);
          await field.fill(validValue);
          assert.equal((await error.innerText()).trim(), "", `${route} editing ${name} clears the old error`);
        }

        // Every positive-measure field rejects zero, negative values and numeric overflow.
        if (fixture.tool !== "polygon") {
          for (const [name, validValue] of Object.entries(fixture.inputs)) {
            const field = page.locator(`#field-${name}`);
            for (const invalidValue of ["0", "-1", "1e309"]) {
              await field.fill(invalidValue);
              await submit.click();
              assert.ok((await error.innerText()).trim().length > 0,
                `${route} should reject ${invalidValue} for ${name}`);
              assert.equal(await result.innerText(), "—");
              assert.equal(await copy.isDisabled(), true);
              await field.fill(validValue);
            }
          }
        } else {
          const coordinate = page.locator("#field-x1");
          await coordinate.fill("1e309");
          await submit.click();
          assert.ok((await error.innerText()).trim().length > 0, `${route} rejects non-finite coordinates`);
          assert.equal(await result.innerText(), "—");
          await coordinate.fill(fixture.inputs.x1);
        }

        if (fixture.tool === "polygon") {
          // A repeated adjacent vertex is invalid geometry; negative coordinates themselves remain valid.
          await page.locator("#field-x4").fill("4");
          await page.locator("#field-y4").fill("3");
          await submit.click();
          assert.ok((await error.innerText()).trim().length > 0, `${route} rejects a repeated adjacent vertex`);
          assert.equal(await result.innerText(), "—");
          await fillValid();
        }

        if (fixture.tool === "rectangle") {
          await page.locator("#field-length").fill("1e-200");
          await page.locator("#field-width").fill("1e-200");
          await submit.click();
          assert.ok((await error.innerText()).trim().length > 0, `${route} rejects an underflowed area result`);
          assert.equal(await result.innerText(), "—");
          await page.locator("#field-length").fill(fixture.inputs.length);
          await page.locator("#field-width").fill(fixture.inputs.width);
        }
        if (fixture.tool === "converter") {
          await page.locator("#field-amount").fill("1e-320");
          await page.locator("#field-from").selectOption("sqft");
          await page.locator("#field-to").selectOption("acre");
          await submit.click();
          assert.ok((await error.innerText()).trim().length > 0, `${route} rejects an underflowed conversion result`);
          assert.equal(await result.innerText(), "—");
          await page.locator("#field-amount").fill(fixture.inputs.amount);
          await page.locator("#field-from").selectOption("acre");
          await page.locator("#field-to").selectOption("sqft");
        }

        await submit.click();
        assert.equal(normalizedNumber(await result.innerText()), fixture.expected,
          `${route} recovers after valid values are restored`);
        await page.locator('#calculator-form [data-action="reset"]').click();
        assert.equal(await result.innerText(), "—", `${route} reset clears result`);
        assert.equal(await copy.isDisabled(), true, `${route} reset disables copy`);
        assert.equal((await error.innerText()).trim(), "", `${route} reset clears validation feedback`);
        for (const name of Object.keys(fixture.inputs)) {
          const expectedResetValue = fixture.tool === "converter" && name === "amount" ? "1" : "";
          assert.equal(await page.locator(`#field-${name}`).inputValue(), expectedResetValue,
            `${route} reset restores the default for ${name}`);
        }
        if (fixture.tool === "converter") {
          assert.equal(await page.locator("#field-from").inputValue(), language === "bn" ? "shotok" : "sqm", `${route} reset restores source unit`);
          assert.equal(await page.locator("#field-to").inputValue(), "sqft", `${route} reset restores target unit`);
        }
      }
    }
    assert.deepEqual(pageErrors, [], "Invalid-input flows must not create browser exceptions");
    t.diagnostic(`Validated invalid-input, result-state, reset and copy behavior on ${fixtures.length} calculators × 3 languages = ${fixtures.length * 3} routes in ${process.env.PLAYWRIGHT_BROWSER || "chromium"}.`);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});


test("keyboard, focus, announcements and mobile interaction are accessible on all twenty calculator routes", async t => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = pathname === "/" ? "index.html" : (pathname.startsWith("/") ? pathname.slice(1) : pathname) + (pathname.endsWith("/") ? "index.html" : "");
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      let body = await readFile(filePath);
      if (extname(filePath) === ".html") body = Buffer.from(body.toString("utf8").replaceAll("https://apex-global-labs.github.io/Ban-Indlandcalculator/", "http://" + req.headers.host + "/"), "utf8");
      const extension = extname(filePath);
      const mime = extension === ".html" ? "text/html; charset=utf-8" :
        extension === ".css" ? "text/css; charset=utf-8" :
        extension === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  if (!browserType) throw new Error(`Unsupported PLAYWRIGHT_BROWSER: ${process.env.PLAYWRIGHT_BROWSER}`);
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 320, height: 800 }, hasTouch: true });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async text => { window.__copiedText = text; } }
      });
    });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));

    for (const fixture of fixtures) {
      for (const language of ["bn", "en", "hi"]) {
        const route = language === "bn"
          ? `calculators/${fixture.slug}/`
          : language === "en" ? `en/calculators/${fixture.slug}/` : `hi/calculators/${fixture.slug}/`;
        await page.goto(`${baseUrl}/${route}`);
        const skip = page.locator(".skip-link");
        const main = page.locator("#main-content");
        const form = page.locator("#calculator-form");
        const error = page.locator("#form-error");
        const result = page.locator("#result");
        const resultValue = page.locator("#result-value");
        const copy = page.locator('#calculator-form [data-action="copy"]');
        const reset = page.locator('#calculator-form [data-action="reset"]');
        const submit = page.locator('#calculator-form button[type="submit"]');

        assert.equal(await skip.count(), 1, `${route} has one skip link`);
        assert.ok((await skip.innerText()).trim().length > 0, `${route} skip link has a localized name`);
        assert.equal(await main.getAttribute("tabindex"), "-1", `${route} main landmark is programmatically focusable`);
        assert.equal(await form.getAttribute("aria-labelledby"), "tool-title", `${route} form has an accessible name`);
        assert.equal(await result.getAttribute("role"), "status");
        assert.equal(await result.getAttribute("aria-live"), "polite");
        assert.equal(await result.getAttribute("aria-atomic"), "true");
        assert.equal(await error.getAttribute("role"), "alert");
        assert.equal(await error.getAttribute("aria-atomic"), "true");

        // The first keyboard stop is the skip link; Enter moves focus to main content.
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement?.className), "skip-link", `${route} skip link is first in tab order`);
        await page.keyboard.press("Enter");
        assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content", `${route} skip link moves focus to main`);

        const firstFieldName = Object.keys(fixture.inputs)[0];
        const firstField = page.locator(`#field-${firstFieldName}`);
        const firstFieldId = `field-${firstFieldName}`;
        // Reach the first form field through keyboard navigation only.
        let reachedFirstField = false;
        for (let i = 0; i < 60; i++) {
          await page.keyboard.press("Tab");
          const activeId = await page.evaluate(() => document.activeElement?.id);
          if (activeId === firstFieldId) { reachedFirstField = true; break; }
        }
        assert.equal(reachedFirstField, true, `${route} keyboard order reaches the first field`);
        assert.notEqual(await firstField.evaluate(el => getComputedStyle(el).boxShadow), "none",
          `${route} keyboard focus has a visible field indicator`);
        assert.equal(await firstField.evaluate(el => el.labels?.length > 0), true, `${route} first field has a programmatic label`);
        // Some tools intentionally start with a useful default (e.g. converter amount = 1).
        // Clear it explicitly so this keyboard flow exercises an invalid submission.
        await firstField.fill("");
        let reachedInvalidSubmit = false;
        for (let i = 0; i < 20; i++) {
          await page.keyboard.press("Tab");
          if (await page.evaluate(el => document.activeElement === el, await submit.elementHandle())) {
            reachedInvalidSubmit = true;
            break;
          }
        }
        assert.equal(reachedInvalidSubmit, true, `${route} keyboard order reaches Calculate with empty fields`);
        await submit.click();
        assert.equal(await page.evaluate(() => document.activeElement?.id), firstFieldId,
          `${route} invalid submission returns focus to the first invalid field`);
        assert.equal(await firstField.getAttribute("aria-invalid"), "true");
        assert.equal(await firstField.getAttribute("aria-describedby"), "form-error");
        assert.ok((await error.innerText()).trim().length > 0, `${route} announces validation error`);
        assert.equal(await resultValue.innerText(), "—");

        // Editing the focused field clears the obsolete error; all inputs remain label-associated.
        await firstField.fill(fixture.inputs[firstFieldName]);
        assert.equal((await error.innerText()).trim(), "");
        assert.equal(await firstField.getAttribute("aria-invalid"), null);
        for (const [name, value] of Object.entries(fixture.inputs)) {
          const field = page.locator(`#field-${name}`);
          assert.equal(await field.evaluate(el => el.labels?.length > 0), true, `${route} ${name} has a label`);
          await field.fill(value);
        }
        for (const [name, value] of Object.entries(fixture.selects || {})) {
          const field = page.locator(`#field-${name}`);
          assert.equal(await field.evaluate(el => el.labels?.length > 0), true, `${route} ${name} has a label`);
          await field.selectOption(value);
        }

        // Tab from the final input through optional polygon controls to Calculate, then activate with Enter.
        let reachedSubmit = false;
        for (let i = 0; i < 20; i++) {
          await page.keyboard.press("Tab");
          if (await page.evaluate(el => document.activeElement === el, await submit.elementHandle())) {
            reachedSubmit = true;
            break;
          }
        }
        assert.equal(reachedSubmit, true, `${route} keyboard order reaches Calculate`);
        await submit.press("Enter");
        assert.equal(normalizedNumber(await resultValue.innerText()), fixture.expected, `${route} keyboard calculation`);
        assert.equal(await copy.isDisabled(), false);
        assert.equal(await result.getAttribute("role"), "status");

        // Copy and reset can both be operated without a pointer.
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement?.dataset?.action), "reset");
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement?.dataset?.action), "copy");
        await page.keyboard.press("Enter");
        assert.ok(await page.evaluate(() => window.__copiedText?.length > 0), `${route} keyboard copy works`);
        await page.keyboard.press("Shift+Tab");
        await page.keyboard.press("Enter");
        assert.equal(await resultValue.innerText(), "—");
        assert.equal(await copy.isDisabled(), true);
        assert.equal(await page.evaluate(() => document.activeElement?.id), firstFieldId,
          `${route} reset returns focus to the first field`);

        // Mobile-sized layout: controls keep a 44px minimum target and remain operable.
        const buttons = page.locator("button:visible");
        for (let i = 0; i < await buttons.count(); i++) {
          const box = await buttons.nth(i).boundingBox();
          assert.ok(box && box.height >= 44, `${route} visible button ${i} meets 44px target height`);
        }
        await firstField.fill(fixture.inputs[firstFieldName]);
        for (const [name, value] of Object.entries(fixture.inputs)) {
          await page.locator(`#field-${name}`).fill(value);
        }
        for (const [name, value] of Object.entries(fixture.selects || {})) {
          await page.locator(`#field-${name}`).selectOption(value);
        }
        await submit.tap();
        assert.equal(normalizedNumber(await resultValue.innerText()), fixture.expected,
          `${route} mobile viewport calculation remains operable`);
      }
    }
    assert.deepEqual(pageErrors, [], "Accessibility interaction flows must not create browser exceptions");
    t.diagnostic(`Validated keyboard navigation, focus recovery, live status, copy/reset and 320px mobile interaction on ${fixtures.length} calculators × 2 languages = ${fixtures.length * 2} routes in ${process.env.PLAYWRIGHT_BROWSER || "chromium"}.`);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});
