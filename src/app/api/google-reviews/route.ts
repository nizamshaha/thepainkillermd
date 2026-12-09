import { NextResponse } from "next/server";
import { googleReviews, type GoogleReview, type GoogleReviewsPayload } from "@/data/googleReviews";

export const revalidate = 3600;

interface PlacesReview {
  name?: string;
  rating?: number;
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

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    const fallback: GoogleReviewsPayload = {
      reviews: googleReviews,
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
        return {
          id: r.name || `places-review-${idx}`,
          authorName,
          authorInitials: toInitials(authorName),
          rating: clampedRating,
          relativeTime: r.relativePublishTimeDescription || "Verified on Google",
          text: (r.text?.text || r.originalText?.text || "").trim(),
          verifiedSource: "Google",
        };
      });

    const payload: GoogleReviewsPayload = {
      reviews: mapped.length > 0 ? mapped : googleReviews,
      rating: typeof data.rating === "number" ? data.rating : null,
      userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      source: mapped.length > 0 ? "places-api" : "local",
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    const fallback: GoogleReviewsPayload = {
      reviews: googleReviews,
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
