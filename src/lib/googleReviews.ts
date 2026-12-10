export interface GoogleReview {
  id: string;
  authorName: string;
  avatarUrl?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  publishedAt: string; // ISO date or timestamp
  displayDate?: string;
  reviewUrl?: string;
}

export interface GoogleReviewsPayload {
  reviews: GoogleReview[];
  rating: number | null;
  userRatingCount: number | null;
  source: "places-api" | "feed" | "local";
}

export const DEFAULT_GOOGLE_PLACE_ID = "ChIJ91jxOadP4DsRf5mSR1UWlvI";
export const GOOGLE_REVIEW_URL = "https://g.page/r/CX-ZkkdVFpbyEBE/review";
export const GOOGLE_MAPS_URL = "https://maps.google.com/maps?cid=17480183559213980031";
export const VERIFIED_PROFILE_RATING = 5.0;
export const VERIFIED_PROFILE_REVIEW_COUNT = 71;

const GENERIC_REVIEWER_NAMES = new Set([
  "verified google patient",
  "google verified user",
  "verified patient",
  "google user",
  "google reviewer",
  "anonymous",
]);

export function isValidReviewerName(name: string): boolean {
  const normalized = name.trim().toLowerCase();
  return normalized.length > 0 && !GENERIC_REVIEWER_NAMES.has(normalized);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatRelativeTime(publishedAt: string, now: Date = new Date()): string {
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) return "";

  const diffMs = Math.max(0, now.getTime() - date.getTime());
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return "Today";
  if (days < 7) return days === 1 ? "1 day ago" : `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (days < 30) return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  const months = Math.floor(days / 30.44);
  if (months < 12) return months <= 1 ? "1 month ago" : `${months} months ago`;
  const years = Math.floor(days / 365.25);
  return years === 1 ? "1 year ago" : `${years} years ago`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeGoogleReview(raw: any, idx: number = 0): GoogleReview | null {
  if (!raw || typeof raw !== "object") return null;

  const authorName = String(
    raw.authorAttribution?.displayName ||
      raw.author_name ||
      raw.reviewer?.displayName ||
      raw.authorName ||
      raw.name ||
      ""
  ).trim();

  if (!isValidReviewerName(authorName)) return null;

  const text = String(
    raw.text?.text ||
      raw.originalText?.text ||
      raw.comment ||
      raw.text ||
      ""
  ).trim();

  if (!text) return null;

  const avatarUrl = String(
    raw.authorAttribution?.photoUri ||
      raw.profile_photo_url ||
      raw.reviewer?.profilePhotoUrl ||
      raw.avatarUrl ||
      raw.photoUrl ||
      ""
  ).trim();

  const rawRating = Number(raw.rating || raw.starRating || 5);
  const rating = Math.min(5, Math.max(1, Math.round(Number.isFinite(rawRating) ? rawRating : 5))) as
    | 1
    | 2
    | 3
    | 4
    | 5;

  const displayDate = String(
    raw.relativePublishTimeDescription ||
      raw.relative_time_description ||
      raw.displayDate ||
      raw.date ||
      ""
  ).trim();

  const publishedAt = String(
    raw.publishTime ||
      raw.updateTime ||
      raw.createTime ||
      raw.publishedAt ||
      raw.timestamp ||
      new Date().toISOString()
  ).trim();

  const id = String(
    raw.id ||
      raw.reviewId ||
      (raw.name && !isValidReviewerName(raw.name) ? raw.name : "") ||
      `google-review-${authorName.toLowerCase().replace(/\s+/g, "-")}-${idx}`
  );

  return {
    id,
    authorName,
    ...(avatarUrl ? { avatarUrl } : {}),
    rating,
    text,
    publishedAt,
    ...(displayDate ? { displayDate } : {}),
    ...(raw.authorAttribution?.uri || raw.reviewUrl
      ? { reviewUrl: String(raw.authorAttribution?.uri || raw.reviewUrl).trim() }
      : {}),
  };
}

export function mergeAndDeduplicateReviews(
  base: GoogleReview[],
  incoming: GoogleReview[]
): GoogleReview[] {
  const seen = new Set<string>();
  const merged: GoogleReview[] = [];

  for (const item of [...incoming, ...base]) {
    if (!item || !isValidReviewerName(item.authorName) || !item.text) continue;
    const key = `${item.authorName.trim().toLowerCase()}::${item.text
      .trim()
      .slice(0, 60)
      .toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  return merged;
}
