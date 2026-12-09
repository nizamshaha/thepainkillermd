import { NextResponse } from "next/server";
import {
  googleReviews,
  sortReviewsChronologically,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/data/googleReviews";

export const revalidate = 3600;

interface PlacesReview {
  name?: string;
  rating?: number;
  publishTime?: string;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string };
}

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
}

function toInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDisplayDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "Verified";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    const fallback: GoogleReviewsPayload = {
      reviews: sortReviewsChronologically(googleReviews, "oldest"),
      rating: null,
      userRatingCount: null,
      source: "local",
    };
    return NextResponse.json(fallback, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=rating,userRatingCount,reviews`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`Places API responded with ${res.status}`);
    }

    const data = (await res.json()) as PlacesResponse;
    const mapped: GoogleReview[] = (data.reviews ?? [])
      .filter((r) => Boolean(r.text?.text || r.originalText?.text))
      .map((r, idx) => {
        const authorName = r.authorAttribution?.displayName?.trim() || "Google Reviewer";
        const rawRating = Math.round(r.rating ?? 5);
        const clampedRating = Math.min(5, Math.max(1, rawRating)) as 1 | 2 | 3 | 4 | 5;
        const publishedAt = r.publishTime
          ? r.publishTime.slice(0, 10)
          : new Date().toISOString().slice(0, 10);
        return {
          id: r.name || `places-review-${idx}`,
          authorName,
          authorInitials: toInitials(authorName),
          rating: clampedRating,
          publishedAt,
          displayDate: formatDisplayDate(publishedAt),
          relativeTime: r.relativePublishTimeDescription || undefined,
          text: (r.text?.text || r.originalText?.text || "").trim(),
          verifiedSource: "Google",
        };
      });

    // Standard Places API caps at 5 reviews; prefer full local export when it has more entries
    const useLocal = googleReviews.length > mapped.length || mapped.length === 0;
    const reviews = sortReviewsChronologically(
      useLocal ? googleReviews : mapped,
      "oldest"
    );

    const payload: GoogleReviewsPayload = {
      reviews,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      source: useLocal ? "local" : "places-api",
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    const fallback: GoogleReviewsPayload = {
      reviews: sortReviewsChronologically(googleReviews, "oldest"),
      rating: null,
      userRatingCount: null,
      source: "local",
    };
    return NextResponse.json(fallback, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    });
  }
}
