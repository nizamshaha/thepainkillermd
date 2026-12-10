"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import VideoModal from "./VideoModal";
import {
  testimonials,
  educationalVideos,
  YOUTUBE_TESTIMONIALS_PLAYLIST_URL,
  YOUTUBE_EDUCATIONAL_PLAYLIST_URL,
} from "@/data/testimonials";
import type { PatientTestimonial, VideoItem } from "@/lib/types";

type TabFilter = "all" | "testimonial" | "animation";

export default function WatchAndLearn() {
  const [activeTab, setActiveTab] = useState<TabFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<PatientTestimonial | undefined>();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | undefined>();

  const openTestimonial = (t: PatientTestimonial) => {
    setSelectedTestimonial(t);
    setSelectedVideo(undefined);
    setModalOpen(true);
  };

  const openVideo = (v: VideoItem) => {
    setSelectedVideo(v);
    setSelectedTestimonial(undefined);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTestimonial(undefined);
    setSelectedVideo(undefined);
  };

  // Curated homepage preview: 3 featured Patient Recovery Stories + 3 featured Educational Videos
  const filteredTestimonials =
    activeTab === "all" || activeTab === "testimonial" ? testimonials.slice(0, 3) : [];
  const filteredAnimations =
    activeTab === "all" || activeTab === "animation"
      ? educationalVideos
          .filter((v) => v.category === "animation" || v.category === "procedure" || v.category === "education")
          .slice(0, 3)
      : [];

  return (
    <section id="videos" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="watch-title">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="section-head">
          <h2
            id="watch-title"
            className="text-[var(--color-text-primary)] mb-4"
          >
            Watch &amp; Learn
          </h2>
          <p className="">
            Hear directly from patients who found relief, and explore 3D anatomical walkthroughs and procedure animations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {([
            { key: "all" as TabFilter, label: "All Videos & Stories" },
            { key: "testimonial" as TabFilter, label: "Patient Stories" },
            { key: "animation" as TabFilter, label: "Medical Animations" },
          ]).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-[var(--color-clinical-600)] text-white shadow-md"
                  : "bg-[var(--color-surface-100)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-200)] border border-[var(--color-surface-300)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Patient Testimonials */}
        {filteredTestimonials.length > 0 && (
          <div className="mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-medical-500)]" />
                Patient Recovery Stories
              </h3>
              <a
                href={YOUTUBE_TESTIMONIALS_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full border border-red-200 transition-colors w-fit"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Watch YouTube Playlist (9+ Stories) →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTestimonials.map((t) => (
                <button
                  key={t.id}
                  onClick={() => openTestimonial(t)}
                  className="group text-left rounded-xl overflow-hidden border border-[var(--color-surface-200)] bg-white hover:shadow-xl transition-all"
                  aria-label={`Watch ${t.patientName}'s recovery story from ${t.condition}`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-gradient-to-br from-[var(--color-primary-100)] to-[var(--color-primary-200)] overflow-hidden">
                    {t.thumbnailUrl ? (
                      <Image
                        src={t.thumbnailUrl}
                        alt={`${t.condition} recovery video thumbnail`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-[var(--color-primary-300)]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    )}
                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-[var(--color-clinical-600)] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    {/* Duration badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white text-xs rounded font-medium">
                      {t.duration}
                    </span>
                    {/* Consent badge */}
                    {t.consentVerified && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-green-600/90 text-white text-xs rounded font-medium flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 text-xs font-semibold rounded bg-[var(--color-medical-100)] text-[var(--color-medical-700)]">
                        Patient Story
                      </span>
                      <span className="text-xs text-[var(--color-text-muted)]">{t.condition}</span>
                    </div>
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-1 line-clamp-2">
                      {t.title || `${t.patientName}'s Recovery from ${t.condition}`}
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="text-xs text-[var(--color-clinical-600)] mt-2 font-medium">
                      Procedure: {t.procedure} →
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Educational Videos & Animations */}
        {filteredAnimations.length > 0 && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-clinical-500)]" />
                Medical Animations &amp; Educational Videos
              </h3>
              <a
                href={YOUTUBE_EDUCATIONAL_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full border border-red-200 transition-colors w-fit"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Sciatica A to Z Playlist (16 Videos) →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAnimations.map((v) => (
                <button
                  key={v.id}
                  onClick={() => openVideo(v)}
                  className="group text-left rounded-xl overflow-hidden border border-[var(--color-surface-200)] bg-white hover:shadow-xl transition-all"
                  aria-label={`Play ${v.title}`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-gradient-to-br from-[var(--color-primary-100)] to-[var(--color-primary-200)] flex items-center justify-center overflow-hidden">
                    {v.thumbnailUrl ? (
                      <Image
                        src={v.thumbnailUrl}
                        alt={`${v.title} video thumbnail`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-[var(--color-primary-300)]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    )}
                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-[var(--color-clinical-600)] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    {/* Duration badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white text-xs rounded font-medium">
                      {v.duration}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                        v.category === "animation"
                          ? "bg-purple-50 text-purple-700"
                          : v.category === "procedure"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-blue-50 text-blue-700"
                      }`}>
                        {v.category === "animation" ? "3D Animation" : v.category === "procedure" ? "Procedure" : "Education"}
                      </span>
                    </div>
                    <h4 className="font-bold text-[var(--color-text-primary)] mb-1">{v.title}</h4>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">{v.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View All CTA linking to dedicated /videos library */}
        <div className="mt-12 text-center">
          <Link
            href="/videos"
            className="glass-btn glass-clear h-11 px-7 text-[15px] inline-flex items-center justify-center gap-2"
          >
            View All Videos &amp; Stories →
          </Link>
        </div>

        {/* Video Modal */}
        <VideoModal
          isOpen={modalOpen}
          onClose={closeModal}
          testimonial={selectedTestimonial}
          video={selectedVideo}
        />
      </div>
    </section>
  );
}
