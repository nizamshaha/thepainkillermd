#!/usr/bin/env node
/**
 * Import verified Google Business Profile / Google Takeout reviews from a JSON or CSV export
 * into src/data/googleReviews.json, deduplicating and sorting Oldest -> Latest.
 *
 * Usage:
 *   node scripts/import-google-reviews.mjs path/to/reviews.json
 *   node scripts/import-google-reviews.mjs path/to/reviews.csv
 */

import fs from "node:fs";
import path from "node:path";

const inputPath = process.argv[2];
if (!inputPath) {
  console.error("Usage: node scripts/import-google-reviews.mjs <path-to-export.json|csv>");
  process.exit(1);
}

const resolvedInput = path.resolve(inputPath);
if (!fs.existsSync(resolvedInput)) {
  console.error(`File not found: ${resolvedInput}`);
  process.exit(1);
}

const STAR_MAP = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

function parseRating(raw) {
  if (typeof raw === "number") return Math.min(5, Math.max(1, Math.round(raw)));
  const str = String(raw || "").trim().toUpperCase();
  if (STAR_MAP[str]) return STAR_MAP[str];
  const n = Number(str);
  return Number.isFinite(n) ? Math.min(5, Math.max(1, Math.round(n))) : 5;
}

function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    if (inQuotes) {
      if (ch === '"' && content[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && content[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((c) => c.trim() !== "")) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] ?? "";
    });
    return obj;
  });
}

function normalizeEntry(entry, idx) {
  const authorName = String(
    entry.authorName ||
      entry.author ||
      entry.reviewer?.displayName ||
      entry.reviewer ||
      "Verified Patient"
  ).trim();
  const rawDate =
    entry.publishedAt ||
    entry.createTime ||
    entry.date ||
    entry.published_at ||
    "";
  const parsedDate = new Date(rawDate);
  if (Number.isNaN(parsedDate.getTime())) return null;
  const publishedAt = parsedDate.toISOString().slice(0, 10);
  const text = String(entry.text || entry.comment || entry.review || "").trim();
  if (!text) return null;

  const avatarUrl =
    entry.avatarUrl || entry.reviewer?.profilePhotoUrl || undefined;
  const reviewUrl = entry.reviewUrl || entry.url || undefined;

  return {
    id: String(entry.id || entry.reviewId || `google-review-${idx + 1}`),
    authorName,
    ...(avatarUrl ? { avatarUrl: String(avatarUrl).trim() } : {}),
    rating: parseRating(entry.rating ?? entry.starRating),
    text,
    publishedAt,
    ...(reviewUrl ? { reviewUrl: String(reviewUrl).trim() } : {}),
  };
}

const rawContent = fs.readFileSync(resolvedInput, "utf8");
let rawItems = [];
if (resolvedInput.toLowerCase().endsWith(".csv")) {
  rawItems = parseCsv(rawContent);
} else {
  const parsed = JSON.parse(rawContent);
  rawItems = Array.isArray(parsed) ? parsed : parsed.reviews || [];
}

// Deduplicate by id or (authorName + publishedAt)
const seen = new Set();
const normalized = rawItems
  .map(normalizeEntry)
  .filter(Boolean)
  .filter((item) => {
    const key = `${item.id}::${item.authorName.toLowerCase()}::${item.publishedAt}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  })
  .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());

const outPath = path.resolve("src/data/googleReviews.json");
fs.writeFileSync(outPath, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");
console.log(`Imported ${normalized.length} deduplicated reviews (Oldest -> Latest) into ${outPath}`);
