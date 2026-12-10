"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { anatomyRegions, getRegionById } from "@/data/anatomy";
import type { AnatomyRegion } from "@/lib/types";
import { AnatomyFigure, PAIN_POINTS, RADIATE } from "@/components/medical/AnatomyFigure";



// Interactive body map: professional front + back anatomical figures with pain points
function BodySilhouette({
  activeRegion,
  onRegionHover,
  onRegionClick,
  hoveredRegion,
}: {
  activeRegion: string | null;
  hoveredRegion: string | null;
  onRegionHover: (id: string | null) => void;
  onRegionClick: (id: string) => void;
}) {
  const focusId = activeRegion || hoveredRegion;
  const focus = focusId ? PAIN_POINTS[focusId] : null;
  return (
    <div className="w-full max-w-[460px] mx-auto">
      <div className="relative rounded-[1.75rem] bg-[var(--mist)] px-4 pt-12 pb-6">
        <p className="absolute top-4 left-0 right-0 text-center text-sm font-medium text-[var(--ink)] h-5" aria-live="polite">
          {focus ? focus.label : "Tap a point to explore"}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(["front", "back"] as const).map((v) => (
            <figure key={v} className="m-0">
              <AnatomyFigure view={v} activeRegion={activeRegion} hoveredRegion={hoveredRegion} onHover={onRegionHover} onSelect={onRegionClick} />
              <figcaption className="mt-2 text-center text-xs font-medium uppercase tracking-[0.12em] text-[var(--grey)]">{v === "front" ? "Front" : "Back"}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="text-center text-sm mt-3 min-h-[2.5rem] text-[var(--color-text-muted)]" aria-live="polite">
        {activeRegion && RADIATE[activeRegion] ? (
          <span className="text-[#9b1c3c] font-medium">{RADIATE[activeRegion].note}</span>
        ) : (
          "Select a point on the body, or choose an area above"
        )}
      </p>
    </div>
  );
}

// Region detail panel
function RegionDetail({ region }: { region: AnatomyRegion }) {
  return (
    <div className="bg-white rounded-[1.75rem] ring-1 ring-[var(--hairline)] p-7 shadow-[var(--shadow-md)] min-h-[420px] transition-opacity duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-[var(--lavender)] flex items-center justify-center">
          <span className="text-[var(--color-clinical-600)] font-bold text-lg">
            {region.name.charAt(0)}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
            {region.label}
          </h3>
        </div>
      </div>

      {/* Conditions */}
      <div className="mb-4">
        <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
          Common Conditions
        </h4>
        <div className="flex flex-wrap gap-2">
          {region.conditions.map((c) => (
            <span
              key={c}
              className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-700)] border border-[var(--color-primary-200)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Mechanisms */}
      <div className="mb-4">
        <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
          Clinical Mechanisms
        </h4>
        <ul className="space-y-1.5">
          {region.mechanisms.map((m, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[var(--color-clinical-500)] flex-shrink-0" />
              {m}
            </li>
          ))}
        </ul>
      </div>

      {/* Nerves */}
      {region.nerves && region.nerves.length > 0 && (
        <div className="mb-4">
          <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
            Relevant Nerves
          </h4>
          <div className="flex flex-wrap gap-2">
            {region.nerves.map((n) => (
              <span
                key={n}
                className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[var(--lavender)] text-[var(--purple-deep)] border border-[var(--color-primary-200)]"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Vertebrae */}
      {region.vertebrae && region.vertebrae.length > 0 && (
        <div>
          <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
            Spinal Levels
          </h4>
          <div className="flex flex-wrap gap-2">
            {region.vertebrae.map((v) => (
              <span
                key={v}
                className="inline-block px-2.5 py-0.5 text-xs font-mono font-medium rounded bg-[var(--color-surface-100)] text-[var(--color-text-secondary)] border border-[var(--color-surface-300)]"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const AUTO_CYCLE_MS = 2000;
const MANUAL_INACTIVITY_MS = 60_000;

export default function BodyMap() {
  const [selectedRegion, setSelectedRegion] = useState<string>(
    () => anatomyRegions[0]?.id ?? "head"
  );
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [isManual, setIsManual] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const inactivityTimerRef = useRef<number | null>(null);
  const region = getRegionById(selectedRegion) || anatomyRegions[0];

  const enterManualMode = useCallback(() => {
    setIsManual(true);
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current = window.setTimeout(() => {
      setIsManual(false);
      inactivityTimerRef.current = null;
    }, MANUAL_INACTIVITY_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);
    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setIsPageHidden(document.visibilityState === "hidden");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-cycle every 2 seconds across all 11 regions unless in manual mode, hidden, or reduced-motion
  useEffect(() => {
    if (isManual || isPageHidden || prefersReducedMotion || anatomyRegions.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSelectedRegion((prev) => {
        const idx = anatomyRegions.findIndex((r) => r.id === prev);
        const nextIdx = (idx + 1) % anatomyRegions.length;
        return anatomyRegions[nextIdx].id;
      });
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isManual, isPageHidden, prefersReducedMotion]);

  const handleRegionClick = useCallback(
    (id: string) => {
      setSelectedRegion(id);
      enterManualMode();
    },
    [enterManualMode]
  );

  // Keyboard navigation for tabs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!tabListRef.current?.contains(document.activeElement)) return;
      const ids = anatomyRegions.map((r) => r.id);
      const current = ids.indexOf(selectedRegion || "");
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = (current + 1) % ids.length;
        setSelectedRegion(ids[next]);
        enterManualMode();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = (current - 1 + ids.length) % ids.length;
        setSelectedRegion(ids[prev]);
        enterManualMode();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedRegion, enterManualMode]);

  return (
    <section
      id="body-map"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="body-map-title"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="section-head">
          <h2
            id="body-map-title"
            className="text-[var(--color-text-primary)] mb-4"
          >
            Where Does It Hurt?
          </h2>
          <p className="">
            Select a body region to explore common pain causes, symptoms, safe self-care, and when to seek medical evaluation. Educational information — not a diagnosis.
          </p>
        </div>

        {/* Tabbed Region Controls — Accessible */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Body regions"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {anatomyRegions.map((r) => (
            <button
              key={r.id}
              role="tab"
              aria-selected={selectedRegion === r.id}
              aria-controls={`panel-${r.id}`}
              id={`tab-${r.id}`}
              tabIndex={selectedRegion === r.id ? 0 : -1}
              className={`px-4 h-10 rounded-full text-sm font-medium transition-colors ${
                selectedRegion === r.id
                  ? "bg-[var(--purple)] text-white"
                  : "bg-white text-[var(--color-text-secondary)] ring-1 ring-inset ring-[var(--line)] hover:ring-[var(--color-primary-300)] hover:text-[var(--ink)]"
              }`}
              onClick={() => handleRegionClick(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Body Map + Detail Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Body Silhouette */}
          <div className="flex justify-center">
            <BodySilhouette
              activeRegion={selectedRegion}
              hoveredRegion={hoveredRegion}
              onRegionHover={setHoveredRegion}
              onRegionClick={handleRegionClick}
            />
          </div>

          {/* Detail Panel */}
          <div onPointerDown={enterManualMode} onKeyDown={enterManualMode}>
            <div
              role="tabpanel"
              id={`panel-${region.id}`}
              aria-labelledby={`tab-${region.id}`}
            >
              <RegionDetail region={region} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
