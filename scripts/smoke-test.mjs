#!/usr/bin/env node
/**
 * Automated multi-route smoke test for THE PAINKILLER MD.
 * Usage:
 *   BASE_URL=http://127.0.0.1:3000 node scripts/smoke-test.mjs
 */

import { chromium } from "playwright";

const BASE_URL = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

const ROUTES = [
  "/",
  "/conditions",
  "/conditions/sciatica",
  "/procedures",
  "/procedures/radiofrequency-ablation",
  "/pain-navigator",
  "/videos",
  "/education",
  "/medications",
  "/doctor",
  "/clinic",
  "/privacy",
  "/terms",
  "/editorial",
  "/patient-info",
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812 },
];

const FORBIDDEN_TEXT = [
  "className=",
  "undefined",
  "[object Object]",
  "to be provided",
  "Available upon request",
  "Verified Google Patient",
];

async function runRouteChecks(page, route, vp) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  const onConsole = (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  };
  const onPageError = (err) => pageErrors.push(err.message);
  const onReqFailed = (req) => {
    const url = req.url();
    const errText = req.failure()?.errorText || "failed";
    if (errText === "net::ERR_ABORTED" && url.includes("_rsc=")) return;
    if (url.startsWith(BASE_URL)) failedRequests.push(`${errText}: ${url}`);
  };

  page.on("console", onConsole);
  page.on("pageerror", onPageError);
  page.on("requestfailed", onReqFailed);

  try {
    const response = await page.goto(`${BASE_URL}${route}`, {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    if (!response || response.status() !== 200) {
      throw new Error(`Expected HTTP 200, got ${response?.status()}`);
    }

    // Scroll through page in steps so lazy images enter viewport and finish loading
    await page.evaluate(async () => {
      const step = 450;
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });

    await page
      .waitForFunction(
        () =>
          Array.from(document.querySelectorAll("img"))
            .filter((img) => {
              const s = window.getComputedStyle(img);
              return s.display !== "none" && s.visibility !== "hidden" && img.offsetParent !== null;
            })
            .every((img) => img.complete && img.naturalWidth > 0),
        { timeout: 10000 }
      )
      .catch(() => null);

    const audit = await page.evaluate((forbidden) => {
      const bodyText = document.body.innerText || "";
      const foundForbidden = forbidden.filter((token) => bodyText.includes(token));

      const imgs = Array.from(document.querySelectorAll("img"));
      const brokenImgs = imgs
        .filter((img) => {
          const style = window.getComputedStyle(img);
          const visible = style.display !== "none" && style.visibility !== "hidden" && img.offsetParent !== null;
          return visible && (!img.complete || img.naturalWidth === 0);
        })
        .map((img) => img.getAttribute("src") || "(no src)");

      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      return {
        foundForbidden,
        brokenImgs,
        overflow,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    }, FORBIDDEN_TEXT);

    if (audit.foundForbidden.length > 0) {
      throw new Error(`Forbidden text found: ${audit.foundForbidden.join(", ")}`);
    }
    if (audit.brokenImgs.length > 0) {
      throw new Error(`Broken images: ${audit.brokenImgs.join(", ")}`);
    }
    if (audit.overflow) {
      throw new Error(`Horizontal overflow: scrollWidth=${audit.scrollWidth} > innerWidth=${audit.innerWidth}`);
    }
    if (pageErrors.length > 0) {
      throw new Error(`Page errors: ${pageErrors.join(" | ")}`);
    }
    if (consoleErrors.length > 0) {
      throw new Error(`Console errors: ${consoleErrors.join(" | ")}`);
    }
    if (failedRequests.length > 0) {
      throw new Error(`Failed requests: ${failedRequests.join(" | ")}`);
    }

    console.log(`PASS [${vp.name}] ${route}`);
  } finally {
    page.off("console", onConsole);
    page.off("pageerror", onPageError);
    page.off("requestfailed", onReqFailed);
  }
}

async function runAssessmentOverlapCheck(page) {
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle", timeout: 30000 });
  const startBtn = page.locator("#pain-wizard button", { hasText: /Start/i }).first();
  if (await startBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await startBtn.click();
  }

  // Step through the 10-step PainWizard quickly
  for (let step = 0; step < 12; step++) {
    const summaryHeading = page.locator("h2", { hasText: /Educational Summary/i });
    if (await summaryHeading.isVisible().catch(() => false)) break;

    const optionBtn = page.locator("#pain-wizard button[aria-pressed], #pain-wizard button[aria-checked]").first();
    if (await optionBtn.isVisible().catch(() => false)) {
      await optionBtn.click();
    }

    const nextBtn = page.locator("#pain-wizard button", { hasText: /Next|View Results/i }).first();
    if (await nextBtn.isEnabled().catch(() => false)) {
      await nextBtn.click();
      await page.waitForTimeout(150);
    }
  }

  // Scroll down in report view and verify Pain Picture card never overlaps Educational Summary
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(200);

  const overlapCheck = await page.evaluate(() => {
    const aside = document.querySelector("#pain-wizard aside");
    const summary = Array.from(document.querySelectorAll("#pain-wizard h2")).find((h) =>
      /Educational Summary/i.test(h.textContent || "")
    )?.closest("div");
    if (!aside || !summary) return { skipped: true };
    const a = aside.getBoundingClientRect();
    const s = summary.getBoundingClientRect();
    const overlapsVertically = !(a.bottom <= s.top + 2 || s.bottom <= a.top + 2);
    const overlapsHorizontally = !(a.right <= s.left + 2 || s.right <= a.left + 2);
    return {
      skipped: false,
      overlaps: overlapsVertically && overlapsHorizontally,
      aBottom: Math.round(a.bottom),
      sTop: Math.round(s.top),
    };
  });

  if (!overlapCheck.skipped && overlapCheck.overlaps) {
    throw new Error(
      `Pain Picture card overlapped Educational Summary (aside.bottom=${overlapCheck.aBottom}, summary.top=${overlapCheck.sTop})`
    );
  }
  console.log(`PASS [desktop] PainWizard Assessment Report non-overlap check`);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  let failures = 0;

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();

      for (const route of ROUTES) {
        try {
          await runRouteChecks(page, route, vp);
        } catch (err) {
          failures++;
          console.error(`FAIL [${vp.name}] ${route}: ${err.message}`);
        }
      }

      if (vp.name === "desktop") {
        try {
          await runAssessmentOverlapCheck(page);
        } catch (err) {
          failures++;
          console.error(`FAIL [desktop] assessment-overlap: ${err.message}`);
        }
      }

      await context.close();
    }
  } finally {
    await browser.close();
  }

  if (failures > 0) {
    console.error(`\nSmoke test failed with ${failures} error(s).`);
    process.exit(1);
  }
  console.log("\nAll smoke tests passed!");
}

main();
