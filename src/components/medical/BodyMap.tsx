"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { anatomyRegions, getRegionById } from "@/data/anatomy";
import { getBodyRegionNarration, AUDIO_UI_LABELS } from "@/data/bodyMapNarration";
import { BODY_MAP_UI, BODY_MAP_REGIONS_I18N } from "@/data/bodyMapI18n";
import { useLocale } from "@/lib/LanguageContext";
import type { AnatomyRegion, Locale } from "@/lib/types";
import { AnatomyFigure, PAIN_POINTS, RADIATE } from "@/components/medical/AnatomyFigure";



// Interactive body map: professional front + back anatomical figures with pain points
function BodySilhouette({
  activeRegion,
  onRegionHover,
  onRegionClick,
  hoveredRegion,
  locale,
}: {
  activeRegion: string | null;
  hoveredRegion: string | null;
  onRegionHover: (id: string | null) => void;
  onRegionClick: (id: string) => void;
  locale: Locale;
}) {
  const ui = BODY_MAP_UI[locale] || BODY_MAP_UI.en;
  const focusId = activeRegion || hoveredRegion;
  const focusLabel = focusId
    ? BODY_MAP_REGIONS_I18N[focusId]?.[locale]?.label || PAIN_POINTS[focusId]?.label
    : null;
  const radiateNote =
    activeRegion && activeRegion in ui.radiateNotes
      ? ui.radiateNotes[activeRegion as keyof typeof ui.radiateNotes]
      : null;

  return (
    <div className="w-full max-w-[460px] mx-auto">
      <div className="relative rounded-[1.75rem] bg-[var(--mist)] px-4 pt-12 pb-6">
        <p className="absolute top-4 left-0 right-0 text-center text-sm font-medium text-[var(--ink)] h-5" aria-live="polite">
          {focusLabel ? focusLabel : ui.tapHint}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(["front", "back"] as const).map((v) => (
            <figure key={v} className="m-0">
              <AnatomyFigure view={v} activeRegion={activeRegion} hoveredRegion={hoveredRegion} onHover={onRegionHover} onSelect={onRegionClick} />
              <figcaption className="mt-2 text-center text-xs font-medium uppercase tracking-[0.12em] text-[var(--grey)]">
                {v === "front" ? ui.front : ui.back}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="text-center text-sm mt-3 min-h-[2.5rem] text-[var(--color-text-muted)]" aria-live="polite">
        {activeRegion && RADIATE[activeRegion] && radiateNote ? (
          <span className="text-[#9b1c3c] font-medium">{radiateNote}</span>
        ) : (
          ui.selectHint
        )}
      </p>
    </div>
  );
}

// Region detail panel
function RegionDetail({
  region,
  isManual,
  isSpeaking,
  locale,
  onToggleAudio,
}: {
  region: AnatomyRegion;
  isManual: boolean;
  isSpeaking: boolean;
  locale: Locale;
  onToggleAudio: () => void;
}) {
  const labels = AUDIO_UI_LABELS[locale] || AUDIO_UI_LABELS.en;
  const ui = BODY_MAP_UI[locale] || BODY_MAP_UI.en;
  const localized = BODY_MAP_REGIONS_I18N[region.id]?.[locale] || BODY_MAP_REGIONS_I18N[region.id]?.en;
  const displayLabel = localized?.label || region.label;
  const displayConditions = localized?.conditions || region.conditions;
  const displayMechanisms = localized?.mechanisms || region.mechanisms;
  const displayNerves = localized?.nerves || region.nerves;

  return (
    <div className="bg-white rounded-[1.75rem] ring-1 ring-[var(--hairline)] p-7 shadow-[var(--shadow-md)] min-h-[420px] transition-opacity duration-300">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--lavender)] flex items-center justify-center">
            <span className="text-[var(--color-clinical-600)] font-bold text-lg">
              {displayLabel.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
              {displayLabel}
            </h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              {isManual ? ui.manualModeHint : ui.autoModeHint}
            </p>
          </div>
        </div>

        {isManual && (
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={labels.ariaLabel}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
              isSpeaking
                ? "bg-[var(--lavender)] text-[var(--purple-deep)] border-[var(--color-primary-200)]"
                : "bg-[var(--mist)] text-[var(--color-text-secondary)] border-[var(--line)] hover:text-[var(--ink)]"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isSpeaking ? "bg-[var(--purple)] animate-pulse" : "bg-[var(--grey)]"
              }`}
              aria-hidden="true"
            />
            {isSpeaking ? labels.playingMute : labels.listen}
          </button>
        )}
      </div>

      {/* Conditions */}
      <div className="mb-4">
        <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
          {ui.commonConditions}
        </h4>
        <div className="flex flex-wrap gap-2">
          {displayConditions.map((c) => (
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
          {ui.clinicalMechanisms}
        </h4>
        <ul className="space-y-1.5">
          {displayMechanisms.map((m, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[var(--color-clinical-500)] flex-shrink-0" />
              {m}
            </li>
          ))}
        </ul>
      </div>

      {/* Nerves */}
      {displayNerves && displayNerves.length > 0 && (
        <div className="mb-4">
          <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-2">
            {ui.relevantNerves}
          </h4>
          <div className="flex flex-wrap gap-2">
            {displayNerves.map((n) => (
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
            {ui.spinalLevels}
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

const LOCALE_VOICE_PRIORITY: Record<Locale, string[]> = {
  en: ["en-in", "en-us", "en-gb", "en"],
  hi: ["hi-in", "hi"],
  gu: ["gu-in", "gu", "hi-in", "hi"],
  mr: ["mr-in", "mr", "hi-in", "hi"],
};

const LOCALE_DEFAULT_LANG: Record<Locale, string> = {
  en: "en-IN",
  hi: "hi-IN",
  gu: "gu-IN",
  mr: "mr-IN",
};

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  locale: Locale
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefs = LOCALE_VOICE_PRIORITY[locale] || LOCALE_VOICE_PRIORITY.en;
  for (const tag of prefs) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag);
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(tag));
    if (prefix) return prefix;
  }
  return null;
}

export default function BodyMap() {
  const { locale } = useLocale();
  const [selectedRegion, setSelectedRegion] = useState<string>(
    () => anatomyRegions[0]?.id ?? "head"
  );
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [isManual, setIsManual] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const tabListRef = useRef<HTMLDivElement>(null);
  const inactivityTimerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackTokenRef = useRef(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const isManualRef = useRef(false);
  const isMutedRef = useRef(false);
  const selectedRegionRef = useRef(selectedRegion);
  const prevLocaleRef = useRef<Locale>(locale);
  const region = getRegionById(selectedRegion) || anatomyRegions[0];

  useEffect(() => {
    isManualRef.current = isManual;
  }, [isManual]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    selectedRegionRef.current = selectedRegion;
  }, [selectedRegion]);

  const stopHtmlAudio = useCallback(() => {
    const current = audioRef.current;
    if (current) {
      current.onended = null;
      current.onerror = null;
      current.pause();
      current.currentTime = 0;
      audioRef.current = null;
    }
  }, []);

  const cancelSpeech = useCallback(() => {
    playbackTokenRef.current += 1;
    stopHtmlAudio();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [stopHtmlAudio]);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current = window.setTimeout(() => {
      cancelSpeech();
      setIsManual(false);
      setIsMuted(false);
      inactivityTimerRef.current = null;
    }, MANUAL_INACTIVITY_MS);
  }, [cancelSpeech]);

  const enterManualMode = useCallback(() => {
    setIsManual(true);
    resetInactivityTimer();
  }, [resetInactivityTimer]);

  const speakFallback = useCallback(
    (text: string, activeLocale: Locale, token: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window) || !text) {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(false);
        }
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices =
        voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices();
      const chosenVoice = pickBestVoice(voices, activeLocale);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = LOCALE_DEFAULT_LANG[activeLocale] || "en-IN";
      }
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onstart = () => {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(true);
        }
      };
      utterance.onend = () => {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(false);
          if (isManualRef.current) {
            resetInactivityTimer();
          }
        }
      };
      utterance.onerror = () => {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(false);
        }
      };
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [resetInactivityTimer]
  );

  const speakRegion = useCallback(
    (regionId: string, activeLocale: Locale) => {
      if (typeof window === "undefined") {
        return;
      }
      playbackTokenRef.current += 1;
      const token = playbackTokenRef.current;
      stopHtmlAudio();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      const { slug, text } = getBodyRegionNarration(regionId, activeLocale);
      if (!text) {
        setIsSpeaking(false);
        return;
      }

      const audioSrc = `/audio/body-map/${activeLocale}/${slug}.mp3`;
      const audio = new Audio(audioSrc);
      audio.preload = "auto";
      audioRef.current = audio;

      let fellBack = false;
      const triggerFallback = () => {
        if (fellBack || playbackTokenRef.current !== token) return;
        fellBack = true;
        stopHtmlAudio();
        speakFallback(text, activeLocale, token);
      };

      audio.onended = () => {
        if (playbackTokenRef.current === token) {
          setIsSpeaking(false);
          if (isManualRef.current) {
            resetInactivityTimer();
          }
        }
      };

      audio.onerror = triggerFallback;

      setIsSpeaking(true);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") {
            return;
          }
          triggerFallback();
        });
      }
    },
    [resetInactivityTimer, speakFallback, stopHtmlAudio]
  );

  // Load available Web Speech voices
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const updateVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
    };
  }, []);

  // Cleanup timers and audio/speech on unmount
  useEffect(() => {
    return () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      stopHtmlAudio();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopHtmlAudio]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);
    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      const hidden = document.visibilityState === "hidden";
      setIsPageHidden(hidden);
      if (hidden) {
        cancelSpeech();
      }
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [cancelSpeech]);

  // Strict mute enforcement while auto-cycling
  useEffect(() => {
    if (!isManual) {
      stopHtmlAudio();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [isManual, stopHtmlAudio]);

  // Re-read in newly selected language when user switches language during Manual Mode
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    if (isManualRef.current && !isMutedRef.current && !isPageHidden) {
      resetInactivityTimer();
      speakRegion(selectedRegionRef.current, locale);
    }
  }, [locale, isPageHidden, resetInactivityTimer, speakRegion]);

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
      setIsManual(true);
      setIsMuted(false);
      resetInactivityTimer();
      speakRegion(id, locale);
    },
    [locale, resetInactivityTimer, speakRegion]
  );

  const handleToggleAudio = useCallback(() => {
    resetInactivityTimer();
    if (isSpeaking) {
      cancelSpeech();
      setIsMuted(true);
    } else {
      setIsMuted(false);
      speakRegion(selectedRegion, locale);
    }
  }, [isSpeaking, cancelSpeech, speakRegion, selectedRegion, locale, resetInactivityTimer]);

  // Keyboard navigation for tabs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!tabListRef.current?.contains(document.activeElement)) return;
      const ids = anatomyRegions.map((r) => r.id);
      const current = ids.indexOf(selectedRegion || "");
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = (current + 1) % ids.length;
        handleRegionClick(ids[next]);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = (current - 1 + ids.length) % ids.length;
        handleRegionClick(ids[prev]);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedRegion, handleRegionClick]);

  const sectionUi = BODY_MAP_UI[locale] || BODY_MAP_UI.en;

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
            {sectionUi.title}
          </h2>
          <p className="">
            {sectionUi.subtitle}
          </p>
        </div>

        {/* Tabbed Region Controls — Accessible */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label={sectionUi.title}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {anatomyRegions.map((r) => {
            const tabLabel = BODY_MAP_REGIONS_I18N[r.id]?.[locale]?.label || r.label;
            return (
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
                {tabLabel}
              </button>
            );
          })}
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
              locale={locale}
            />
          </div>

          {/* Detail Panel */}
          <div onPointerDown={enterManualMode} onKeyDown={enterManualMode}>
            <div
              role="tabpanel"
              id={`panel-${region.id}`}
              aria-labelledby={`tab-${region.id}`}
            >
              <RegionDetail
                region={region}
                isManual={isManual}
                isSpeaking={isSpeaking}
                locale={locale}
                onToggleAudio={handleToggleAudio}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
