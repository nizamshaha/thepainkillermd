export interface GoogleReview {
  id: string;
  authorName: string;
  authorInitials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  relativeTime: string;
  text: string;
  verifiedSource: "Google";
}

export interface GoogleReviewsPayload {
  reviews: GoogleReview[];
  rating: number | null;
  userRatingCount: number | null;
  source: "places-api" | "local";
}

export const GOOGLE_REVIEW_URL = "https://g.page/r/CX-ZkkdVFpbyEBE/review";

/**
 * Owner-verified Google Business Profile reviews.
 *
 * STRICT CONTENT POLICY:
 * - Only add real, owner-verified Google reviews copied verbatim from the
 *   clinic's Google Business Profile (or configure GOOGLE_PLACES_API_KEY and
 *   GOOGLE_PLACE_ID in server environment variables for live sync).
 * - Never fabricate or AI-generate patient names, ratings, or review text.
 */
export const googleReviews: GoogleReview[] = [
  // TODO: Replace with verified Google review
  // {
  //   id: "google-review-1",
  //   authorName: "Verified Patient Name",
  //   authorInitials: "VP",
  //   rating: 5,
  //   relativeTime: "2 months ago",
  //   text: "Verbatim review text copied from Google Business Profile.",
  //   verifiedSource: "Google",
  // },
];
