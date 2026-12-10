import rawReviewsData from "./googleReviews.json";
import rawMeta from "./googleReviewsMeta.json";
import {
  formatRelativeTime,
  getInitials,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  isValidReviewerName,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/lib/googleReviews";

export const VERIFIED_PROFILE_RATING =
  typeof rawMeta?.rating === "number" ? rawMeta.rating : 5.0;
export const VERIFIED_PROFILE_REVIEW_COUNT =
  typeof rawMeta?.userRatingCount === "number" ? rawMeta.userRatingCount : 71;

export {
  formatRelativeTime,
  getInitials,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  isValidReviewerName,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  type GoogleReview,
  type GoogleReviewsPayload,
};

export const googleReviews: GoogleReview[] = (rawReviewsData as unknown[])
  .map((item, idx) => normalizeGoogleReview(item, idx))
  .filter((r): r is GoogleReview => r !== null && r.rating === 5);
