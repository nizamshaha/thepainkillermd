import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  googleReviews,
  VERIFIED_PROFILE_RATING,
  VERIFIED_PROFILE_REVIEW_COUNT,
} from "@/data/googleReviews";
import {
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/lib/googleReviews";

export const revalidate = 600; // Revalidate every 10 minutes on Vercel Hobby

async function fetchFromOptionalSupabase(): Promise<GoogleReview[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return [];

  try {
    const supabase = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("google_reviews")
      .select("*")
      .eq("rating", 5)
      .order("published_at", { ascending: false })
      .limit(100);

    if (error || !Array.isArray(data)) return [];
    return data
      .map((row, idx) =>
        normalizeGoogleReview(
          {
            id: row.id,
            authorName: row.author_name,
            avatarUrl: row.avatar_url,
            rating: row.rating,
            text: row.text,
            publishedAt: row.published_at,
            displayDate: row.display_date,
          },
          idx
        )
      )
      .filter((r): r is GoogleReview => r !== null && r.rating === 5);
  } catch {
    return [];
  }
}

export async function GET() {
  const supabaseReviews = await fetchFromOptionalSupabase();

  const merged = mergeAndDeduplicateReviews(googleReviews, supabaseReviews).filter(
    (r) => r.rating === 5
  );

  const payload: GoogleReviewsPayload = {
    reviews: merged,
    rating: VERIFIED_PROFILE_RATING,
    userRatingCount: Math.max(VERIFIED_PROFILE_REVIEW_COUNT, merged.length),
    source: supabaseReviews.length > 0 ? "feed" : "local",
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
    },
  });
}
