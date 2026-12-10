"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { HOME_UI } from "@/data/homeI18n";
import {
  formatRelativeTime,
  getInitials,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  googleReviews as initialReviews,
  mergeAndDeduplicateReviews,
  normalizeGoogleReview,
  VERIFIED_PROFILE_RATING,
  VERIFIED_PROFILE_REVIEW_COUNT,
  type GoogleReview,
  type GoogleReviewsPayload,
} from "@/data/googleReviews";

const SYNC_INTERVAL_MS = 600_000; // Re-check for new Google reviews every 10 minutes

function splitAndSortPriority(list: GoogleReview[]): {
  priority: GoogleReview[];
  others: GoogleReview[];
} {
  const priority: GoogleReview[] = [];
  const others: GoogleReview[] = [];

  for (const r of list) {
    if (r.rating === 5 && Boolean(r.avatarUrl && r.avatarUrl.trim().length > 0)) {
      priority.push(r);
    } else {
      others.push(r);
    }
  }

  // Prioritized reviews: latest first
  priority.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return { priority, others };
}

function prioritizeReviewsDeterministically(list: GoogleReview[]): GoogleReview[] {
  const { priority, others } = splitAndSortPriority(list);
  return [...priority, ...others];
}

function prioritizeThenRandomizeReviews(list: GoogleReview[]): GoogleReview[] {
  const { priority, others } = splitAndSortPriority(list);

  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }

  return [...priority, ...others];
}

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

function VerifiedBadgeIcon({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-label="Verified Google review" role="img">
      <path
        fill="#1a73e8"
        d="M12 2l2.39 1.98 3.08-.36.94 2.96 2.75 1.43-.59 3.04 1.65 2.63-1.98 2.39.36 3.08-2.96.94-1.43 2.75-3.04-.59L10.54 24l-2.39-1.98-3.08.36-.94-2.96-2.75-1.43.59-3.04L.32 12.32l1.98-2.39-.36-3.08 2.96-.94 1.43-2.75 3.04.59L12 2z"
        transform="scale(0.92) translate(1,1)"
      />
      <path
        fill="#ffffff"
        d="M10.2 15.6l-3.1-3.1 1.4-1.4 1.7 1.7 4.7-4.7 1.4 1.4-6.1 6.1z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-[3px]"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars on Google`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-[19px] h-[19px] ${star <= rating ? "text-[#fbbc04]" : "text-[#cbd5e1]"}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewerAvatar({ review }: { review: GoogleReview }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = getInitials(review.authorName);

  return (
    <div className="relative w-[72px] h-[72px] mx-auto -mt-[88px] mb-3">
      {review.avatarUrl && !imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={review.avatarUrl}
          alt={review.authorName}
          width={72}
          height={72}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-[72px] h-[72px] rounded-full object-cover border-[3px] border-white shadow-[0_3px_10px_rgba(0,0,0,0.14)] bg-[#e2e8f0]"
        />
      ) : (
        <div
          className="w-[72px] h-[72px] rounded-full bg-[#0f766e] text-white font-semibold text-[22px] flex items-center justify-center border-[3px] border-white shadow-[0_3px_10px_rgba(0,0,0,0.14)] tracking-[0.5px]"
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
      <span
        className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white border-[1.5px] border-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] flex items-center justify-center"
        title="Verified on Google"
      >
        <GoogleGIcon className="w-[15px] h-[15px]" />
      </span>
    </div>
  );
}

export default function OurTestimonials() {
  const t = useT();
  const { locale } = useLocale();
  const testimonialsUi = (HOME_UI[locale] || HOME_UI.en).testimonialsChrome;
  const [reviews, setReviews] = useState<GoogleReview[]>(() =>
    prioritizeReviewsDeterministically(initialReviews)
  );
  const [apiRating, setApiRating] = useState<number | null>(null);
  const [apiReviewCount, setApiReviewCount] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const syncReviews = () => {
      fetch("/api/google-reviews")
        .then((res) => (res.ok ? res.json() : null))
        .then((data: GoogleReviewsPayload | null) => {
          if (cancelled || !data) return;
          if (Array.isArray(data.reviews) && data.reviews.length > 0) {
            const normalized = data.reviews
              .map((r, i) => normalizeGoogleReview(r, i))
              .filter((r): r is GoogleReview => r !== null);
            if (normalized.length > 0) {
              setReviews((prev) =>
                prioritizeThenRandomizeReviews(mergeAndDeduplicateReviews(prev, normalized))
              );
            }
          }
          if (typeof data.rating === "number") setApiRating(data.rating);
          if (typeof data.userRatingCount === "number") setApiReviewCount(data.userRatingCount);
        })
        .catch(() => {
          // Silently fall back to verified local reviews
        });
    };

    syncReviews();
    const syncTimer = window.setInterval(syncReviews, SYNC_INTERVAL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(syncTimer);
    };
  }, []);

  const displayedReviews = reviews;
  const totalReviews = displayedReviews.length;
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

  // Auto-advance every 2 seconds on both desktop and mobile unless paused, expanded, or reduced-motion
  useEffect(() => {
    if (totalReviews <= 1 || isExpanded || isInteracting || prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalReviews);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [totalReviews, isExpanded, isInteracting, prefersReducedMotion]);

  const totalCount =
    apiReviewCount ?? (totalReviews > 0 ? VERIFIED_PROFILE_REVIEW_COUNT : null);
  const averageRating = useMemo(() => {
    if (apiRating !== null) return apiRating.toFixed(1);
    if (totalReviews === 0) return null;
    return VERIFIED_PROFILE_RATING.toFixed(1);
  }, [apiRating, totalReviews]);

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
    if (e.touches.length !== 1) return;
    setIsInteracting(true);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping.current || e.touches.length !== 1) return;
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = Math.abs(e.touches[0].clientX - touchStartX.current);
    const dy = Math.abs(e.touches[0].clientY - touchStartY.current);
    if (dy > dx) isSwiping.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isSwiping.current && touchStartX.current !== null && e.changedTouches.length === 1) {
      const diffX = e.changedTouches[0].clientX - touchStartX.current;
      if (diffX < -40) goNext();
      else if (diffX > 40) goPrev();
    }
    isSwiping.current = false;
    touchStartX.current = null;
    touchStartY.current = null;
    window.setTimeout(() => setIsInteracting(false), 1200);
  };

  return (
    <section
      id="our-testimonials"
      aria-labelledby="our-testimonials-title"
      className="w-full py-16 sm:py-24 px-4"
      style={{
        backgroundColor: "#ffffff",
        backgroundImage: "radial-gradient(rgba(15, 118, 110, 0.08) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto max-w-[1120px]">
        {/* 1. Section Header */}
        <header className="text-center mb-10 sm:mb-12 reveal">
          <h2
            id="our-testimonials-title"
            className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-[#0f3d56] tracking-[-0.02em] leading-[1.2]"
          >
            {t("testimonials.title")}
          </h2>
          <div
            className="w-[180px] h-[2px] bg-[#0f3d56]/85 mx-auto mt-3.5 mb-3 rounded-full"
            aria-hidden="true"
          />
          <p className="text-[14.5px] text-[#475569]">
            {t("testimonials.subtitle")}
          </p>
        </header>

        {/* 2. Aligned Two-Row Desktop Grid (Portrait Frame matches Review Card Top & Bottom) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.34fr_0.66fr] lg:gap-x-11 lg:items-stretch">
          {/* Row 1, Col 1 (Desktop) / Top (Mobile): Framed Doctor Portrait */}
          <div className="order-1 lg:order-1 w-full max-w-[340px] lg:max-w-none mx-auto lg:pt-11 lg:pb-3 flex flex-col reveal">
            <div
              className="rounded-[20px] p-[6px] overflow-hidden shadow-[0_14px_32px_rgba(15,61,86,0.14)] lg:flex-1 lg:h-full"
              style={{ background: "linear-gradient(145deg, #0f766e, #0f3d56)" }}
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-[15px] bg-[#e2e8f0]">
                <Image
                  src="/images/Dr.Shahnavaz_1.png"
                  alt="Dr. Shahnawaz F Shah, Interventional Spine & Pain Physician"
                  width={2336}
                  height={1752}
                  sizes="(max-width: 1024px) 340px, 380px"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>

          {/* Row 2, Col 1 (Desktop) / Below Portrait (Mobile): Doctor Caption */}
          <div className="order-2 lg:order-3 mt-3 mb-6 lg:mb-0 text-center">
            <p className="text-base font-bold text-[#0f172a]">Dr. Shahnawaz F Shah</p>
            <p className="mt-0.5 text-[13px] text-[#475569]">
              Interventional Spine &amp; Pain Physician
            </p>
          </div>

          {/* Row 1, Col 2 (Desktop) / Middle (Mobile): One-at-a-Time Google Review Slider */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Google Patient Reviews"
            tabIndex={0}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setIsInteracting(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setIsInteracting(false);
            }}
            onFocus={(e) => {
              if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
                setIsInteracting(true);
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsInteracting(false);
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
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
            className="order-3 lg:order-2 w-full min-w-0 select-none flex flex-col justify-center focus-visible:outline-2 focus-visible:outline-[#0f766e] focus-visible:outline-offset-4 rounded-2xl"
          >
            {totalReviews > 0 ? (
              <div className="relative w-full lg:px-14">
                {totalReviews > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={t("testimonials.prev")}
                      className="hidden lg:flex absolute left-0 top-[calc(50%+16px)] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-[#cbd5e1] shadow-[0_3px_10px_rgba(15,23,42,0.1)] text-[#0f3d56] hover:bg-[#f8fafc] hover:border-[#0f766e] hover:scale-105 transition-all items-center justify-center"
                    >
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={t("testimonials.next")}
                      className="hidden lg:flex absolute right-0 top-[calc(50%+16px)] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-[#cbd5e1] shadow-[0_3px_10px_rgba(15,23,42,0.1)] text-[#0f3d56] hover:bg-[#f8fafc] hover:border-[#0f766e] hover:scale-105 transition-all items-center justify-center"
                    >
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </>
                )}

                <div className="overflow-hidden pt-11 pb-3 w-full">
                  <div
                    className={`flex items-stretch ${
                      prefersReducedMotion
                        ? ""
                        : "transition-transform duration-[550ms] ease-[cubic-bezier(0.25,0.8,0.25,1)]"
                    }`}
                    style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
                  >
                    {displayedReviews.map((review, idx) => {
                      const isLong = review.text.length > 170;
                      const expanded = isExpanded && idx === safeIndex;
                      return (
                        <div key={review.id} className="box-border flex-[0_0_100%] max-w-full px-1 flex">
                          <article className="relative w-full min-h-[260px] lg:min-h-[300px] bg-[#f4f6f8] rounded-2xl pt-[52px] pb-7 px-6 lg:pt-[54px] lg:pb-8 lg:px-11 text-center flex flex-col items-center justify-center border border-[#0f172a]/[0.06] shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_26px_rgba(15,23,42,0.07)] transition-shadow">
                            <ReviewerAvatar review={review} />

                            <div className="tpmd-reviewer-name mt-1 mb-0.5 text-base font-bold text-[#0f172a] leading-[1.3]">
                              {review.authorName}
                            </div>
                            <p className="mb-3 text-[13px] text-[#475569]">
                              <time dateTime={review.publishedAt}>
                                {review.displayDate || formatRelativeTime(review.publishedAt)}
                              </time>
                            </p>

                            <div className="inline-flex items-center justify-center gap-1.5 mb-3.5">
                              <StarRow rating={review.rating} />
                              <VerifiedBadgeIcon />
                            </div>

                            <div className="w-full max-w-[600px] flex-grow flex flex-col items-center">
                              <p
                                className={`text-[15px] leading-[1.62] text-[#1e293b] text-center select-text break-words ${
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
                                  className="mt-2.5 px-3 min-h-[44px] text-[13.5px] font-semibold text-[#0f766e] hover:text-[#0f3d56] hover:bg-[#0f766e]/[0.08] rounded-md transition-colors"
                                >
                                  {expanded ? t("testimonials.readLess") : t("testimonials.readMore")}
                                </button>
                              )}
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-11 pb-3 px-2 lg:px-14">
                <article className="relative w-full min-h-[260px] bg-[#f4f6f8] rounded-2xl pt-[52px] pb-7 px-6 lg:pt-[54px] lg:pb-8 lg:px-11 text-center flex flex-col items-center border border-[#0f172a]/[0.06] shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
                  <div className="relative w-[72px] h-[72px] mx-auto -mt-[88px] mb-3 rounded-full bg-white border-[3px] border-white shadow-[0_3px_10px_rgba(0,0,0,0.14)] flex items-center justify-center">
                    <GoogleGIcon className="w-8 h-8" />
                  </div>
                  <p className="mt-1 mb-0.5 text-base font-bold text-[#0f172a]">
                    {t("testimonials.verifiedGoogle")}
                  </p>
                  <p className="mb-3 text-[13px] text-[#475569]">THE PAINKILLER MD</p>
                  <p className="max-w-[600px] text-[15px] leading-[1.62] text-[#1e293b]">
                    {t("testimonials.emptyNotice")}
                  </p>
                </article>
              </div>
            )}
          </div>

          {/* Row 2, Col 2 (Desktop) / Bottom (Mobile): Pagination, Summary & CTA */}
          <div className="order-4 lg:order-4 w-full">
            {totalReviews > 1 && totalReviews <= 15 && (
              <div
                className="mt-2 px-3 flex items-center justify-center flex-wrap gap-1.5"
                role="tablist"
                aria-label="Review slides"
              >
                {segmentIndices.map((idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Go to review ${idx + 1} of ${totalReviews}`}
                      onClick={() => goTo(idx)}
                      className="min-h-[44px] px-0.5 flex items-center justify-center"
                    >
                      <span
                        className={`block h-[5px] rounded-full transition-all duration-300 ${
                          active
                            ? "w-[34px] bg-[#0f3d56]"
                            : "w-6 bg-[#cbd5e1] hover:bg-[#64748b]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
            {totalReviews > 15 && (
              <div className="mt-2 px-3 flex flex-col items-center gap-1.5">
                <div className="w-full max-w-[260px] h-[5px] bg-[#cbd5e1] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0f3d56] rounded-full transition-[width] duration-300"
                    style={{ width: `${((safeIndex + 1) / totalReviews) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-[#475569]">
                  {testimonialsUi.reviewWord} {safeIndex + 1} {testimonialsUi.ofWord} {totalReviews}
                </span>
              </div>
            )}

            {averageRating !== null && totalCount !== null && (
              <p className="mt-3 px-3 text-center text-[14.5px] leading-[1.55] text-[#334155]">
                <strong className="font-bold text-[#0f172a]">Google</strong> {testimonialsUi.ratingPrefix}{" "}
                <strong className="font-bold text-[#0f172a]">{averageRating}</strong> {testimonialsUi.of5BasedOn}{" "}
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0f3d56] underline underline-offset-[3px] hover:text-[#0f766e]"
                >
                  {totalCount} {totalCount === 1 ? testimonialsUi.reviewSingular : testimonialsUi.reviewPlural}
                </a>
              </p>
            )}

            <div className="mt-4 text-center">
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0f766e] hover:bg-[#0f3d56] text-white text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#0f3d56] focus-visible:outline-offset-2"
              >
                {t("testimonials.writeReview")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
