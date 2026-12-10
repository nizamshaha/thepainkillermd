#!/usr/bin/env node
/**
 * Free, zero-billing cloud sync script for Google Maps reviews.
 * Runs in GitHub Actions (Playwright installed in CI, NOT in package.json).
 *
 * Fail-safe: If Google Maps blocks or returns 0 reviews, exits 0 without
 * modifying src/data/googleReviews.json or src/data/googleReviewsMeta.json.
 */

import fs from "node:fs";
import path from "node:path";

const MAPS_URL = "https://maps.google.com/maps?cid=17480183559213980031&hl=en";
const REVIEWS_PATH = path.resolve("src/data/googleReviews.json");
const META_PATH = path.resolve("src/data/googleReviewsMeta.json");

const GENERIC_NAMES = new Set([
  "verified google patient",
  "google verified user",
  "verified patient",
  "google user",
  "google reviewer",
  "anonymous",
]);

function isValidName(name) {
  const n = String(name || "").trim().toLowerCase();
  return n.length > 0 && !GENERIC_NAMES.has(n);
}

function estimateIsoFromRelative(rel) {
  const now = new Date();
  const text = String(rel || "").toLowerCase();
  const numMatch = text.match(/(\d+)/);
  const n = numMatch ? Number(numMatch[1]) : 1;
  const d = new Date(now);
  if (text.includes("day")) d.setDate(d.getDate() - n);
  else if (text.includes("week")) d.setDate(d.getDate() - n * 7);
  else if (text.includes("month")) d.setMonth(d.getMonth() - n);
  else if (text.includes("year")) d.setFullYear(d.getFullYear() - n);
  return d.toISOString().slice(0, 10);
}

async function main() {
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    console.log("Playwright is not installed; skipping Google Maps sync.");
    process.exit(0);
  }

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      locale: "en-US",
      viewport: { width: 1280, height: 900 },
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();

    await page.goto(MAPS_URL, { waitUntil: "domcontentloaded", timeout: 30000 });

    // Dismiss Google consent dialog if present
    const consentBtn = page.locator('button:has-text("Accept all"), button:has-text("Reject all")').first();
    if (await consentBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await consentBtn.click().catch(() => {});
    }

    // Switch to Reviews tab if visible
    const reviewsTab = page.locator('button[role="tab"]').filter({ hasText: /Reviews/i }).first();
    if (await reviewsTab.isVisible({ timeout: 8000 }).catch(() => false)) {
      await reviewsTab.click().catch(() => {});
    }

    await page.waitForSelector(".jftiEf", { timeout: 12000 }).catch(() => null);

    // Scroll reviews pane to load additional reviews
    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => {
        const scroller = document.querySelector(".m6QErb.DxyBCb");
        if (scroller) scroller.scrollBy(0, 1200);
      });
      await page.waitForTimeout(800);
    }

    // Expand truncated "More" buttons
    const moreButtons = page.locator("button.w8nwRe");
    const moreCount = await moreButtons.count();
    for (let i = 0; i < Math.min(moreCount, 20); i++) {
      await moreButtons.nth(i).click().catch(() => {});
    }

    const extracted = await page.evaluate(() => {
      const ratingEl = document.querySelector(".F7nice span[aria-hidden='true']");
      const countEl = document.querySelector(".F7nice span[aria-label*='review']");
      const overallRating = ratingEl ? parseFloat(ratingEl.textContent || "") : null;
      const countMatch = countEl
        ? (countEl.getAttribute("aria-label") || countEl.textContent || "").match(/([\d,]+)/)
        : null;
      const totalCount = countMatch ? Number(countMatch[1].replace(/,/g, "")) : null;

      const cards = Array.from(document.querySelectorAll(".jftiEf"));
      const reviews = cards.map((card) => {
        const name = (card.querySelector(".d4r55")?.textContent || "").trim();
        const avatar = (card.querySelector("img.NBa7we")?.getAttribute("src") || "").trim();
        const date = (card.querySelector(".rsqaWe")?.textContent || "").trim();
        const text = (card.querySelector(".wiI7pd")?.textContent || "").trim();
        const starLabel = card.querySelector(".kvMYJc")?.getAttribute("aria-label") || "";
        const starMatch = starLabel.match(/(\d)/);
        const rating = starMatch ? Number(starMatch[1]) : 5;
        return { name, avatar, date, text, rating };
      });

      return { overallRating, totalCount, reviews };
    });

    const validFiveStar = (extracted.reviews || []).filter(
      (r) =>
        r.rating === 5 &&
        isValidName(r.name) &&
        r.text &&
        r.text.length > 0
    );

    if (validFiveStar.length === 0) {
      console.log("No 5-star reviews extracted (guest view/rate limit); keeping existing dataset intact.");
      process.exit(0);
    }

    const existing = JSON.parse(fs.readFileSync(REVIEWS_PATH, "utf8"));
    const existingMeta = fs.existsSync(META_PATH)
      ? JSON.parse(fs.readFileSync(META_PATH, "utf8"))
      : { rating: 5.0, userRatingCount: 71 };

    const seen = new Set(
      existing.map(
        (r) =>
          `${r.authorName.trim().toLowerCase()}::${r.text
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 60)
            .toLowerCase()}`
      )
    );

    let added = 0;
    const merged = [...existing];
    for (const r of validFiveStar) {
      const normalizedText = r.text.replace(/\s+/g, " ").trim();
      const key = `${r.name.trim().toLowerCase()}::${normalizedText.slice(0, 60).toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      added++;
      const highResAvatar =
        r.avatar && r.avatar.includes("lh3.googleusercontent.com")
          ? r.avatar.replace(/=w\d+-h\d+/i, "=w96-h96")
          : "";
      merged.push({
        id: `google-review-${r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
        authorName: r.name,
        ...(highResAvatar ? { avatarUrl: highResAvatar } : {}),
        rating: 5,
        text: normalizedText,
        publishedAt: estimateIsoFromRelative(r.date),
        ...(r.date ? { displayDate: r.date } : {}),
      });
    }

    if (added > 0) {
      fs.writeFileSync(REVIEWS_PATH, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
      console.log(`Added ${added} new 5-star Google review(s). Total stored: ${merged.length}`);
    } else {
      console.log("No new 5-star reviews to add.");
    }

    const nextRating =
      typeof extracted.overallRating === "number" && !Number.isNaN(extracted.overallRating)
        ? extracted.overallRating
        : existingMeta.rating;
    const nextCount =
      typeof extracted.totalCount === "number" &&
      extracted.totalCount > (existingMeta.userRatingCount || 0)
        ? extracted.totalCount
        : existingMeta.userRatingCount;

    if (nextCount !== existingMeta.userRatingCount || nextRating !== existingMeta.rating) {
      fs.writeFileSync(
        META_PATH,
        `${JSON.stringify({ rating: nextRating, userRatingCount: nextCount }, null, 2)}\n`,
        "utf8"
      );
      console.log(`Updated meta: rating=${nextRating}, userRatingCount=${nextCount}`);
    }
  } catch (err) {
    console.log(`Sync skipped cleanly (${err?.message || "unknown error"}). Existing files untouched.`);
    process.exit(0);
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
}

main();
