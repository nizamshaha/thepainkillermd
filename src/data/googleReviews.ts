export interface GoogleReview {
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

/**
 * Owner-verified Google Business Profile reviews (sorted Oldest -> Latest).
 *
 * STRICT CONTENT POLICY:
 * - Only add real, owner-verified Google reviews copied verbatim from the
 *   clinic's Google Business Profile, or import them via:
 *   `node scripts/import-google-reviews.mjs <path-to-export.json-or-csv>`
 * - Never fabricate or AI-generate patient names, dates, ratings, or review text.
 */
const rawGoogleReviews: GoogleReview[] = [
  // TODO: Replace with verified Google review
  // {
  //   id: "google-review-1",
  //   authorName: "Verified Patient Name",
  //   authorInitials: "VP",
  //   rating: 5,
  //   publishedAt: "2022-06-15",
  //   displayDate: "Jun 2022",
  //   text: "Verbatim review text copied from Google Business Profile.",
  //   verifiedSource: "Google",
  // },
];

export const googleReviews: GoogleReview[] = sortReviewsChronologically(
  rawGoogleReviews,
  "oldest"
);
