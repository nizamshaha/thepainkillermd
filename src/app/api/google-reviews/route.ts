import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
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

export const revalidate = 600; // Auto-revalidate every 10 minutes on Vercel

interface PlacesResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: unknown[];
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit & { next?: { revalidate?: number } },
  timeoutMs: number = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function optionalUpsertToSupabase(reviews: GoogleReview[]): Promise<void> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || reviews.length === 0) return;

  try {
    const supabase = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const rows = reviews.map((r) => ({
      id: r.id,
      author_name: r.authorName,
      avatar_url: r.avatarUrl ?? null,
      rating: r.rating,
      text: r.text,
      published_at: r.publishedAt,
      display_date: r.displayDate ?? null,
    }));
    await supabase.from("google_reviews").upsert(rows, { onConflict: "id" });
  } catch {
    // Non-blocking: never fail the API route if Supabase is unconfigured or table doesn't exist
  }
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
      const res = await fetchWithTimeout(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "rating,userRatingCount,reviews",
          },
          next: { revalidate: 600 },
        },
        5000
      );
      if (res.ok) {
        const data = (await res.json()) as PlacesResponse;
        if (typeof data.rating === "number") liveRating = data.rating;
        if (typeof data.userRatingCount === "number") liveCount = data.userRatingCount;
        // Strict filter: ONLY 5-star reviews with valid real reviewer names
        const normalized = (data.reviews ?? [])
          .map((item, idx) => normalizeGoogleReview(item, idx))
          .filter((r): r is GoogleReview => r !== null && r.rating === 5);
        if (normalized.length > 0) {
          incoming.push(...normalized);
          source = "places-api";
        }
      }
    } catch {
      // Gracefully fall through to Source B / verified base dataset
    }
  }

  // Source B: Optional full-archive JSON feed
  if (feedUrl && feedUrl.startsWith("https://")) {
    try {
      const res = await fetchWithTimeout(
        feedUrl,
        { next: { revalidate: 600 } },
        5000
      );
      if (res.ok) {
        const data = await res.json();
        const rawList = Array.isArray(data) ? data : data?.reviews ?? [];
        if (typeof data?.rating === "number") liveRating = data.rating;
        if (typeof data?.totalReviews === "number") liveCount = data.totalReviews;
        if (typeof data?.userRatingCount === "number") liveCount = data.userRatingCount;
        const normalized = (Array.isArray(rawList) ? rawList : [])
          .map((item, idx) => normalizeGoogleReview(item, idx))
          .filter((r): r is GoogleReview => r !== null && r.rating === 5);
        if (normalized.length > 0) {
          incoming.push(...normalized);
          source = "feed";
        }
      }
    } catch {
      // Gracefully fall through to verified base dataset
    }
  }

  if (incoming.length > 0) {
    await optionalUpsertToSupabase(incoming);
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
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
    },
  });
}
