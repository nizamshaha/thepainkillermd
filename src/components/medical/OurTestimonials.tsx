"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useT } from "@/lib/useT";
import {
  formatRelativeTime,
  getInitials,
  GOOGLE_REVIEW_URL,
  googleReviews as initialReviews,
  sortReviewsChronologically,
  type GoogleReview,
  type GoogleReviewsPayload,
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

function VerifiedBadgeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#1d9bf0" />
      <path
        d="M6.3 10.3l2.3 2.3 5.1-5.1"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars on Google`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-[#f59e0b]" : "text-[#d4d4dc]"}`}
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

function ReviewerAvatar({ review }: { review: GoogleReview }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = getInitials(review.authorName);

  return (
    <div className="relative w-[68px] h-[68px] mx-auto -mt-20 mb-4">
      {review.avatarUrl && !imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={review.avatarUrl}
          alt={review.authorName}
          width={68}
          height={68}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-[68px] h-[68px] rounded-full object-cover border-4 border-white shadow-sm bg-[#e7defa]"
        />
      ) : (
        <div
          className="w-[68px] h-[68px] rounded-full bg-[var(--purple)] text-white font-semibold text-xl flex items-center justify-center border-4 border-white shadow-sm"
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
      <span
        className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white ring-2 ring-white shadow-sm flex items-center justify-center"
        title="Verified on Google"
      >
        <GoogleGIcon className="w-3.5 h-3.5" />
      </span>
    </div>
  );
}

export default function OurTestimonials() {
  const t = useT();
  const [reviews, setReviews] = useState<GoogleReview[]>(initialReviews);
  const [apiRating, setApiRating] = useState<number | null>(null);
  const [apiReviewCount, setApiReviewCount] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GoogleReviewsPayload | null) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(sortReviewsChronologically(data.reviews));
        }
        if (typeof data.rating === "number") setApiRating(data.rating);
        if (typeof data.userRatingCount === "number") setApiReviewCount(data.userRatingCount);
      })
      .catch(() => {
        // Silently fall back to local verified reviews
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sortedReviews = useMemo(
    () => sortReviewsChronologically(reviews),
    [reviews]
  );

  const totalReviews = sortedReviews.length;
  const safeIndex = totalReviews > 0 ? activeIndex % totalReviews : 0;

  const goTo = useCallback(
    (index: number) => {
      if (totalReviews === 0) return;
      setIsExpanded(false);
      setActiveIndex(((index % totalReviews) + totalReviews) % totalReviews);
    },
    [totalReviews]
  );

  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);
  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);

  // Auto-advance every 5 seconds on both desktop and mobile unless paused, expanded, or reduced-motion
  useEffect(() => {
    if (totalReviews <= 1 || isExpanded || isInteracting || prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalReviews);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [totalReviews, isExpanded, isInteracting, prefersReducedMotion]);

  // Compute dynamic rating summary (never hardcoded)
  const totalCount = apiReviewCount ?? (totalReviews > 0 ? totalReviews : null);
  const averageRating = useMemo(() => {
    if (apiRating !== null) return apiRating.toFixed(1);
    if (totalReviews === 0) return null;
    const sum = sortedReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / totalReviews).toFixed(1);
  }, [apiRating, sortedReviews, totalReviews]);

  const segmentIndices = useMemo(() => {
    if (totalReviews <= 12) {
      return Array.from({ length: totalReviews }, (_, i) => i);
    }
    const windowSize = 9;
    const half = Math.floor(windowSize / 2);
    let start = Math.max(0, safeIndex - half);
    const end = Math.min(totalReviews, start + windowSize);
    if (end - start < windowSize) {
      start = Math.max(0, end - windowSize);
    }
    return Array.from({ length: end - start }, (_, i) => start + i);
  }, [totalReviews, safeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsInteracting(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (startX !== null && endX !== null) {
      const delta = endX - startX;
      if (Math.abs(delta) > 40) {
        if (delta < 0) goNext();
        else goPrev();
      }
    }
    window.setTimeout(() => setIsInteracting(false), 1200);
  };

  return (
    <section
      id="our-testimonials"
      className="py-24 sm:py-32 bg-[var(--canvas)]"
      aria-labelledby="our-testimonials-title"
    >
      <div className="container-page">
        {/* 1. Section Header with Thin Accent Underline */}
        <div className="section-head reveal">
          <h2 id="our-testimonials-title">{t("testimonials.title")}</h2>
          <span
            className="mx-auto mt-4 block h-[3px] w-14 rounded-full bg-[var(--color-medical-500)]"
            aria-hidden="true"
          />
          <p>{t("testimonials.subtitle")}</p>
        </div>

        {/* 2. Responsive Two-Column Split on Desktop (34% / 66%), Stacked on Mobile */}
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[0.34fr_0.66fr] gap-10 lg:gap-14 items-center">
          {/* Left Column (Desktop) / Top (Mobile) — Framed Doctor Portrait */}
          <div className="reveal mx-auto w-full max-w-sm lg:max-w-none">
            <div className="rounded-2xl overflow-hidden border-2 border-[var(--color-medical-500)]/45 bg-[var(--white)] p-1.5 shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--lavender)]/25">
                <Image
                  src="/images/Dr.Shahnavaz_1.png"
                  alt="Dr. Shahnawaz F Shah, Interventional Spine & Pain Physician"
                  width={2336}
                  height={1752}
                  sizes="(max-width: 1024px) 384px, 34vw"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Column (Desktop) / Bottom (Mobile) — Single-Card Auto-Sliding Carousel */}
          <div className="w-full max-w-xl mx-auto lg:max-w-none">
            {totalReviews > 0 ? (
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label={t("testimonials.title")}
                tabIndex={0}
                onMouseEnter={() => setIsInteracting(true)}
                onMouseLeave={() => setIsInteracting(false)}
                onFocus={() => setIsInteracting(true)}
                onBlur={() => setIsInteracting(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    goPrev();
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    goNext();
                  }
                }}
                className="relative lg:px-14 focus-visible:outline-2 focus-visible:outline-[var(--purple)] focus-visible:outline-offset-4 rounded-xl"
              >
                {/* Left / Right Circular Arrow Controls */}
                {totalReviews > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={t("testimonials.prev")}
                      className="absolute left-1 sm:left-2 lg:left-0 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-[var(--white)] border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--color-medical-500)] hover:text-[var(--color-medical-600)] shadow-sm transition-colors flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={t("testimonials.next")}
                      className="absolute right-1 sm:right-2 lg:right-0 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-[var(--white)] border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--color-medical-500)] hover:text-[var(--color-medical-600)] shadow-sm transition-colors flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Single-Card Viewport */}
                <div className="overflow-hidden pt-10">
                  <div
                    className={`flex ${prefersReducedMotion ? "" : "transition-transform duration-500 ease-out"}`}
                    style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
                  >
                    {sortedReviews.map((review, idx) => {
                      const isLong = review.text.length > 170;
                      const expanded = isExpanded && idx === safeIndex;
                      return (
                        <div key={review.id} className="w-full shrink-0 px-0.5">
                          <article className="bg-[#f4f5f7] border border-[var(--hairline)] rounded-xl pt-12 pb-8 px-6 sm:px-10 text-center shadow-[var(--shadow-sm)]">
                            <ReviewerAvatar review={review} />

                            <h3 className="text-[17px] font-bold text-[var(--ink)]">
                              {review.authorName}
                            </h3>
                            <p className="mt-0.5 text-xs sm:text-[13px] text-[#595668]">
                              <time dateTime={review.publishedAt}>
                                {formatRelativeTime(review.publishedAt)}
                              </time>
                            </p>

                            <div className="mt-3 flex items-center justify-center gap-1.5">
                              <StarRow rating={review.rating} />
                              <VerifiedBadgeIcon className="w-4 h-4 shrink-0" />
                            </div>

                            <p
                              className={`mt-4 max-w-prose mx-auto text-[15px] leading-relaxed text-[var(--ink)]/90 ${
                                expanded ? "" : "line-clamp-4"
                              }`}
                            >
                              {review.text}
                            </p>

                            {isLong && (
                              <button
                                type="button"
                                onClick={() => setIsExpanded((v) => !v)}
                                aria-expanded={expanded}
                                className="mt-2 inline-flex items-center justify-center min-h-[44px] px-3 text-sm font-semibold text-[var(--purple-deep)] hover:underline"
                              >
                                {expanded ? t("testimonials.readLess") : t("testimonials.readMore")}
                              </button>
                            )}
                          </article>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-10 lg:px-14">
                <div className="bg-[#f4f5f7] border border-[var(--hairline)] rounded-xl pt-12 pb-8 px-6 sm:px-10 text-center shadow-[var(--shadow-sm)]">
                  <div className="w-[68px] h-[68px] mx-auto -mt-20 mb-4 rounded-full bg-white border border-[var(--hairline)] shadow-sm flex items-center justify-center">
                    <GoogleGIcon className="w-7 h-7" />
                  </div>
                  <p className="text-[17px] font-bold text-[var(--ink)]">
                    Dr. Shahnawaz F Shah
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#595668]">
                    {t("testimonials.verifiedGoogle")}
                  </p>
                  <p className="mt-4 max-w-prose mx-auto text-[15px] leading-relaxed text-[var(--ink)]/85">
                    {t("testimonials.emptyNotice")}
                  </p>
                </div>
              </div>
            )}

            {/* 4. Segmented Progress Bar */}
            {totalReviews > 1 && (
              <div
                className="mt-5 flex items-center justify-center gap-1.5"
                role="tablist"
                aria-label="Review pagination"
              >
                {segmentIndices.map((idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Review ${idx + 1} of ${totalReviews}`}
                      onClick={() => goTo(idx)}
                      className="min-h-[44px] px-1 flex items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          active ? "w-7 bg-[var(--ink)]" : "w-4 bg-[#d4d4dc] hover:bg-[#9e9ea9]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* 5. Google Rating Summary & Review CTA */}
            <div className="mt-7 text-center">
              {averageRating !== null && totalCount !== null && (
                <p className="text-sm sm:text-[15px] text-[#595668] mb-5">
                  <strong className="font-semibold text-[var(--ink)]">Google</strong> rating score:{" "}
                  <strong className="font-semibold text-[var(--ink)]">{averageRating}</strong> of 5,
                  based on{" "}
                  <strong className="font-semibold text-[var(--ink)]">{totalCount} reviews</strong>
                </p>
              )}

              <Button
                label={t("testimonials.writeReview")}
                href={GOOGLE_REVIEW_URL}
                variant="primary"
                size="lg"
                newTab
                icon={<GoogleGIcon className="w-4 h-4" />}
              />

              <p className="mt-4 text-xs sm:text-[13px] text-[#595668] leading-relaxed">
                {t("testimonials.disclaimer")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
