import rawReviewsData from "./googleReviews.json";

export interface GoogleReview {
  id: string;
  authorName: string;
  avatarUrl?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  publishedAt: string; // ISO date "YYYY-MM-DD"
  displayDate?: string;
  reviewUrl?: string;
}

export interface GoogleReviewsPayload {
  reviews: GoogleReview[];
  rating: number | null;
  userRatingCount: number | null;
  source: "places-api" | "local";
}

export const GOOGLE_REVIEW_URL = "https://g.page/r/CX-ZkkdVFpbyEBE/review";
export const GOOGLE_MAPS_URL = "https://maps.google.com/maps?cid=17480183559213980031";

// Verified Google Business Profile totals for Dr Shahnawaz Pain Management Centre, Surat
export const VERIFIED_PROFILE_RATING = 5.0;
export const VERIFIED_PROFILE_REVIEW_COUNT = 71;

export function sortReviewsChronologically(list: GoogleReview[]): GoogleReview[] {
  return [...list].sort(
    (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
  );
}

export function getInitials(name: string): string {
  if (name.trim().toLowerCase() === "verified google patient") return "GP";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatRelativeTime(publishedAt: string, now: Date = new Date()): string {
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) return "Verified on Google";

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

export const googleReviews: GoogleReview[] = sortReviewsChronologically(
  rawReviewsData as GoogleReview[]
);
