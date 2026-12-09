"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useT } from "@/lib/useT";
import {
  GOOGLE_REVIEW_URL,
  googleReviews as initialReviews,
  sortReviewsChronologically,
  type GoogleReview,
  type GoogleReviewsPayload,
  type ReviewSortOrder,
} from "@/data/googleReviews";

function GoogleGIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars on Google`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-[#f59e0b]" : "text-[var(--hairline)]"}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.448a1 1 0 0 0-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.538 1.118l-3.367-2.448a1 1 0 0 0-1.175 0l-3.367 2.448c-.783.57-1.838-.197-1.538-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const dateBadge = review.displayDate || review.relativeTime || "Verified";

  return (
    <article className="bg-[var(--white)] border border-[var(--hairline)] rounded-2xl p-6 shrink-0 w-[85vw] max-w-[340px] sm:w-[340px] flex flex-col justify-between shadow-[var(--shadow-sm)] snap-start">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="h-10 w-10 rounded-full bg-[var(--mist)] border border-[var(--hairline)] text-[var(--purple-deep)] font-semibold text-sm flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              {review.authorInitials}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[var(--ink)] truncate">
                {review.authorName}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--grey)]">
                <time dateTime={review.publishedAt}>{dateBadge}</time>
                <span aria-hidden="true">·</span>
                <span>{review.verifiedSource}</span>
              </div>
            </div>
          </div>
          <span
            className="h-7 w-7 rounded-full bg-[var(--canvas)] border border-[var(--hairline)] flex items-center justify-center shrink-0"
            title="Verified on Google"
          >
            <GoogleGIcon className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <StarRow rating={review.rating} />
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]/85 line-clamp-5">
          {review.text}
        </p>
      </div>
    </article>
  );
}

export default function OurTestimonials() {
  const t = useT();
  const [reviews, setReviews] = useState<GoogleReview[]>(initialReviews);
  const [rating, setRating] = useState<number | null>(null);
  const [userRatingCount, setUserRatingCount] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<ReviewSortOrder>("oldest");
  const [isPaused, setIsPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GoogleReviewsPayload | null) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
        if (typeof data.rating === "number") setRating(data.rating);
        if (typeof data.userRatingCount === "number") setUserRatingCount(data.userRatingCount);
      })
      .catch(() => {
        // Silently fall back to local verified reviews
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sortedReviews = useMemo(
    () => sortReviewsChronologically(reviews, sortOrder),
    [reviews, sortOrder]
  );

  // Scale animation duration smoothly (~5.5s per card) regardless of list size
  const marqueeDurationSeconds = Math.max(24, Math.round(sortedReviews.length * 5.5));

  const scrollByCard = (direction: -1 | 1) => {
    setIsPaused(true);
    const el = viewportRef.current;
    if (!el) return;
    const step = Math.min(356, Math.round(el.clientWidth * 0.85));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const hasReviews = sortedReviews.length > 0;

  return (
    <section
      id="our-testimonials"
      className="py-24 sm:py-32 bg-[var(--mist)]"
      aria-labelledby="our-testimonials-title"
    >
      <div className="container-page">
        {/* Section Heading */}
        <div className="section-head reveal">
          <p className="kicker">{t("testimonials.kicker")}</p>
          <h2 id="our-testimonials-title">{t("testimonials.title")}</h2>
          <p>{t("testimonials.subtitle")}</p>
        </div>

        {/* Top Feature — Studio Portrait of Dr. Shahnawaz F Shah */}
        <figure className="reveal mx-auto max-w-[800px] rounded-[1.5rem] bg-[var(--white)] border border-[var(--hairline)] overflow-hidden shadow-[var(--shadow-md)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--lavender)]/30">
            <Image
              src="/images/dr-shah-testimonials.png"
              alt="Dr. Shahnawaz F Shah performing an image-guided interventional pain procedure at The Painkiller MD clinic"
              width={2336}
              height={1752}
              sizes="(max-width: 768px) 100vw, 800px"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="px-5 py-5 sm:px-7 sm:py-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Dr. Shahnawaz F Shah
              </p>
              <p className="mt-0.5 text-sm text-[var(--grey)] leading-snug">
                {t("testimonials.doctorCredentials")}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-full bg-[var(--canvas)] border border-[var(--hairline)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] shrink-0">
              <GoogleGIcon className="w-4 h-4 shrink-0" />
              <span>
                {rating !== null && userRatingCount !== null
                  ? `${rating.toFixed(1)} ★ (${userRatingCount}) · ${t("testimonials.verifiedGoogle")}`
                  : t("testimonials.verifiedGoogle")}
              </span>
            </div>
          </figcaption>
        </figure>

        {/* Below the Doctor's Photo — Chronological Auto-Scrolling Google Reviews Strip */}
        <div className="mt-12 sm:mt-14">
          {hasReviews ? (
            <div
              className="reviews-marquee-wrap"
              onTouchStart={() => setIsPaused(true)}
            >
              {/* Sort Pill & Accessible Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 max-w-[800px] mx-auto">
                <div
                  className="inline-flex items-center rounded-full bg-[var(--white)] border border-[var(--hairline)] p-1"
                  role="group"
                  aria-label={t("testimonials.sortLabel")}
                >
                  <button
                    type="button"
                    onClick={() => setSortOrder("oldest")}
                    aria-pressed={sortOrder === "oldest"}
                    className={`min-h-[36px] px-3.5 rounded-full text-xs font-semibold transition-colors ${
                      sortOrder === "oldest"
                        ? "bg-[var(--purple)] text-white"
                        : "text-[var(--grey)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t("testimonials.sortOldest")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortOrder("latest")}
                    aria-pressed={sortOrder === "latest"}
                    className={`min-h-[36px] px-3.5 rounded-full text-xs font-semibold transition-colors ${
                      sortOrder === "latest"
                        ? "bg-[var(--purple)] text-white"
                        : "text-[var(--grey)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t("testimonials.sortLatest")}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollByCard(-1)}
                    aria-label={t("testimonials.prev")}
                    className="h-11 w-11 rounded-full bg-[var(--white)] border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--purple)]/40 hover:text-[var(--purple)] transition-colors flex items-center justify-center"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-pressed={isPaused}
                    aria-label={isPaused ? t("testimonials.play") : t("testimonials.pause")}
                    className="h-11 px-4 rounded-full bg-[var(--white)] border border-[var(--hairline)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--purple)]/40 hover:text-[var(--purple)] transition-colors inline-flex items-center gap-1.5"
                  >
                    {isPaused ? (
                      <>
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span>{t("testimonials.play")}</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                        </svg>
                        <span>{t("testimonials.pause")}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByCard(1)}
                    aria-label={t("testimonials.next")}
                    className="h-11 w-11 rounded-full bg-[var(--white)] border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--purple)]/40 hover:text-[var(--purple)] transition-colors flex items-center justify-center"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Marquee Viewport with Edge Fade Masks */}
              <div className="relative">
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 z-10 bg-gradient-to-r from-[var(--mist)] to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 z-10 bg-gradient-to-l from-[var(--mist)] to-transparent"
                  aria-hidden="true"
                />

                <div
                  ref={viewportRef}
                  className={`reviews-marquee-viewport ${
                    isPaused ? "overflow-x-auto snap-x snap-proximity" : "overflow-hidden"
                  }`}
                >
                  <div
                    className={`reviews-marquee-track ${isPaused ? "is-paused" : ""}`}
                    style={{ animationDuration: `${marqueeDurationSeconds}s` }}
                  >
                    {sortedReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                    <div className="reviews-marquee-duplicate flex gap-4" aria-hidden="true">
                      {sortedReviews.map((review) => (
                        <ReviewCard key={`dup-${review.id}`} review={review} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[800px] rounded-2xl bg-[var(--white)] border border-[var(--hairline)] p-6 sm:p-8 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--mist)] border border-[var(--hairline)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)]">
                <GoogleGIcon className="w-4 h-4" />
                <span>{t("testimonials.verifiedGoogle")}</span>
              </div>
              <p className="mt-3 text-[15px] text-[var(--grey)] max-w-xl mx-auto leading-relaxed">
                {t("testimonials.emptyNotice")}
              </p>
            </div>
          )}
        </div>

        {/* Google Review CTA Bar */}
        <div className="mt-10 text-center max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              label={t("testimonials.writeReview")}
              href={GOOGLE_REVIEW_URL}
              variant="primary"
              size="lg"
              newTab
              icon={<GoogleGIcon className="w-4 h-4" />}
            />
            <Button
              label={t("testimonials.viewAllGoogle")}
              href={GOOGLE_REVIEW_URL}
              variant="outline"
              size="lg"
              newTab
            />
          </div>
          <p className="mt-4 text-xs sm:text-[13px] text-[var(--grey)] leading-relaxed">
            {t("testimonials.disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}
