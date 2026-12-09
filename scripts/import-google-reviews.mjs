#!/usr/bin/env node
/**
 * Import verified Google Business Profile reviews from a JSON or CSV export
 * and write them sorted Oldest -> Latest into src/data/googleReviews.ts.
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

function toInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDisplayDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Verified";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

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

  return {
    id: String(entry.id || entry.reviewId || `google-review-${idx + 1}`),
    authorName,
    authorInitials: toInitials(authorName),
    rating: parseRating(entry.rating ?? entry.starRating),
    publishedAt,
    displayDate: formatDisplayDate(publishedAt),
    text,
    verifiedSource: "Google",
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

const normalized = rawItems
  .map(normalizeEntry)
  .filter(Boolean)
  .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());

const outPath = path.resolve("src/data/googleReviews.ts");
const serialized = JSON.stringify(normalized, null, 2);

const output = `export interface GoogleReview {
  id: string;
  authorName: string;
  authorInitials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  publishedAt: string; // ISO date "YYYY-MM-DD"
  displayDate: string; // e.g. "Jun 2022", "Nov 2024", "Dec 2026"
  relativeTime?: string;
  text: string;
  verifiedSource: "Google";
}

export interface GoogleReviewsPayload {
  reviews: GoogleReview[];
  rating: number | null;
  userRatingCount: number | null;
  source: "places-api" | "local";
}

export type ReviewSortOrder = "oldest" | "latest";

export const GOOGLE_REVIEW_URL = "https://g.page/r/CX-ZkkdVFpbyEBE/review";

export function sortReviewsChronologically(
  list: GoogleReview[],
  order: ReviewSortOrder = "oldest"
): GoogleReview[] {
  return [...list].sort((a, b) => {
    const diff = new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
    return order === "oldest" ? diff : -diff;
  });
}

const rawGoogleReviews: GoogleReview[] = ${serialized};

export const googleReviews: GoogleReview[] = sortReviewsChronologically(
  rawGoogleReviews,
  "oldest"
);
`;

fs.writeFileSync(outPath, output, "utf8");
console.log(`Imported ${normalized.length} verified reviews (sorted Oldest -> Latest) into ${outPath}`);
