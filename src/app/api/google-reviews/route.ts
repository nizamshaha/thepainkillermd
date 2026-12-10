import { NextResponse } from "next/server";
import { googleReviews } from "@/data/googleReviews";
import {
  DEFAULT_GOOGLE_PLACE_ID,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  VERIFIED_PROFILE_RATING,
  VERIFIED_PROFILE_REVIEW_COUNT,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/lib/googleReviews";

export const revalidate = 3600;

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: unknown[];
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || DEFAULT_GOOGLE_PLACE_ID;
  const feedUrl = process.env.GOOGLE_REVIEWS_FEED_URL;

  const incoming: GoogleReview[] = [];
  let liveRating: number | null = null;
  let liveCount: number | null = null;
  let source: GoogleReviewsPayload["source"] = "local";

  // Source A: Google Places API (New v1)
  if (apiKey && placeId) {
    try {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "rating,userRatingCount,reviews",
          },
          next: { revalidate: 3600 },
        }
      );
      if (res.ok) {
        const data = (await res.json()) as PlacesResponse;
        if (typeof data.rating === "number") liveRating = data.rating;
        if (typeof data.userRatingCount === "number") liveCount = data.userRatingCount;
        const normalized = (data.reviews ?? [])
          .map((item, idx) => normalizeGoogleReview(item, idx))
          .filter((r): r is GoogleReview => r !== null);
        if (normalized.length > 0) {
          incoming.push(...normalized);
          source = "places-api";
        }
      }
    } catch {
      // Fall through to Source B / local archive
    }
  }

  // Source B: Optional full-archive JSON feed
  if (feedUrl && feedUrl.startsWith("https://")) {
    try {
      const res = await fetch(feedUrl, { next: { revalidate: 3600 } });
      if (res.ok) {
        const data = await res.json();
        const rawList = Array.isArray(data) ? data : data?.reviews ?? [];
        if (typeof data?.rating === "number") liveRating = data.rating;
        if (typeof data?.totalReviews === "number") liveCount = data.totalReviews;
        if (typeof data?.userRatingCount === "number") liveCount = data.userRatingCount;
        const normalized = (Array.isArray(rawList) ? rawList : [])
          .map((item, idx) => normalizeGoogleReview(item, idx))
          .filter((r): r is GoogleReview => r !== null);
        if (normalized.length > 0) {
          incoming.push(...normalized);
          source = "feed";
        }
      }
    } catch {
      // Fall through to local archive
    }
  }

  const merged = mergeAndDeduplicateReviews(googleReviews, incoming);
  const payload: GoogleReviewsPayload = {
    reviews: merged,
    rating: liveRating ?? VERIFIED_PROFILE_RATING,
    userRatingCount: liveCount ?? Math.max(VERIFIED_PROFILE_REVIEW_COUNT, merged.length),
    source,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
