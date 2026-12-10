import rawReviewsData from "./googleReviews.json";
import {
  formatRelativeTime,
  getInitials,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  isValidReviewerName,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  VERIFIED_PROFILE_RATING,
  VERIFIED_PROFILE_REVIEW_COUNT,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/lib/googleReviews";

export {
  formatRelativeTime,
  getInitials,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  isValidReviewerName,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  VERIFIED_PROFILE_RATING,
  VERIFIED_PROFILE_REVIEW_COUNT,
  type GoogleReview,
  type GoogleReviewsPayload,
};

export const googleReviews: GoogleReview[] = (rawReviewsData as unknown[])
  .map((item, idx) => normalizeGoogleReview(item, idx))
  .filter((r): r is GoogleReview => r !== null);
