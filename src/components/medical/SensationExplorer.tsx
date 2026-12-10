"use client";

import Glyph from "@/components/ui/Glyph";
import { useState, useCallback } from "react";
import { painSensations } from "@/data/sensations";
import { SENSATION_UI, SENSATIONS_I18N } from "@/data/sensationsI18n";
import { useLocale } from "@/lib/LanguageContext";
import type { Locale, PainSensation } from "@/lib/types";

const PATHWAY_COLORS = {
  nociceptive: "var(--color-pathway-nociceptive)",
  neuropathic: "var(--color-pathway-neuropathic)",
  nociplastic: "var(--color-pathway-nociplastic)",
} as const;

// Sensation card
function SensationCard({
  sensation,
  isSelected,
  onClick,
  locale,
}: {
  sensation: PainSensation;
  isSelected: boolean;
  onClick: () => void;
  locale: Locale;
}) {
  const ui = SENSATION_UI[locale] || SENSATION_UI.en;
  const localized = SENSATIONS_I18N[sensation.id]?.[locale] || SENSATIONS_I18N[sensation.id]?.en;
  const pathwayColor = PATHWAY_COLORS[sensation.pathway];
  const pathwayLabel = ui.pathways[sensation.pathway].label;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-2xl transition-[box-shadow,background-color] flex gap-3.5 items-start ${
        isSelected
          ? "bg-white ring-2 ring-[var(--ink)] shadow-[var(--shadow-md)]"
          : "bg-white ring-1 ring-[var(--line)] hover:ring-[var(--color-primary-300)]"
      }`}
      aria-expanded={isSelected}
    >
      <span className="shrink-0 h-10 w-10 rounded-xl bg-[var(--panel)] flex items-center justify-center text-xl" role="img" aria-hidden="true">
        <Glyph e={sensation.icon} className="w-5 h-5 text-[var(--purple)]" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-[var(--ink)] leading-snug">{localized?.label || sensation.label}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-xs font-medium" style={{ color: pathwayColor }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: pathwayColor }} />
          {pathwayLabel}
        </span>
        <span className="mt-1.5 block text-sm text-[var(--color-text-secondary)] line-clamp-2">{localized?.description || sensation.description}</span>
      </span>
    </button>
  );
}

// Detail panel
function SensationDetail({ sensation, locale }: { sensation: PainSensation; locale: Locale }) {
  const ui = SENSATION_UI[locale] || SENSATION_UI.en;
  const localized = SENSATIONS_I18N[sensation.id]?.[locale] || SENSATIONS_I18N[sensation.id]?.en;
  const pathwayColor = PATHWAY_COLORS[sensation.pathway];
  const pathwayLabel = ui.pathways[sensation.pathway].label;

  return (
    <div className="animate-slide-up bg-white rounded-xl border border-[var(--color-surface-300)] p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-12 w-12 rounded-2xl bg-[var(--lavender)] flex items-center justify-center"><Glyph e={sensation.icon} className="w-6 h-6 text-[var(--purple)]" /></span>
        <div>
          <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">
            {localized?.label || sensation.label}
          </h3>
          <span
            className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full mt-1"
            style={{
              background: `color-mix(in srgb, ${pathwayColor} 10%, white)`,
              color: pathwayColor,
              border: `1px solid color-mix(in srgb, ${pathwayColor} 30%, white)`,
            }}
          >
            {pathwayLabel} {ui.pathwaySuffix}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="mb-5">
        <h4 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
          {ui.descriptionLabel}
        </h4>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          {localized?.description || sensation.description}
        </p>
      </div>

      {/* Mechanism */}
      <div className="mb-5 p-4 rounded-lg bg-[var(--color-surface-50)] border border-[var(--color-surface-200)]">
        <h4 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
          {ui.mechanismLabel}
        </h4>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
          {localized?.mechanism || sensation.mechanism}
        </p>
      </div>

      {/* Associated Conditions */}
      <div className="mb-5">
        <h4 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
          {ui.conditionsLabel}
        </h4>
        <div className="flex flex-wrap gap-2">
          {(localized?.associatedConditions || sensation.associatedConditions).map((c) => (
            <span
              key={c}
              className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-700)] border border-[var(--color-primary-200)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Clinical Notes */}
      <div className="p-4 rounded-lg bg-[var(--color-surface-100)] border-l-4 border-[var(--color-clinical-500)]">
        <h4 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
          {ui.clinicalNotesLabel}
        </h4>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed italic">
          {localized?.clinicalNotes || sensation.clinicalNotes}
        </p>
      </div>
    </div>
  );
}

export default function SensationExplorer() {
  const { locale } = useLocale();
  const ui = SENSATION_UI[locale] || SENSATION_UI.en;
  const [selected, setSelected] = useState<string | null>(null);
  const [filterPathway, setFilterPathway] = useState<string | null>(null);

  const filteredSensations = filterPathway
    ? painSensations.filter((s) => s.pathway === filterPathway)
    : painSensations;

  const selectedSensation = selected
    ? painSensations.find((s) => s.id === selected)
    : null;

  const handleSelect = useCallback((id: string) => {
    setSelected((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="sensation-explorer"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[var(--color-surface-50)]"
      aria-labelledby="sensation-title"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="section-head">
          <h2
            id="sensation-title"
            className="text-[var(--color-text-primary)] mb-4"
          >
            {ui.title}
          </h2>
          <p className="">
            {ui.subtitle}
          </p>
        </div>

        {/* Pathway Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button
            onClick={() => setFilterPathway(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              !filterPathway
                ? "bg-[var(--color-primary-900)] text-white"
                : "bg-white ring-1 ring-inset ring-[var(--line)] text-[var(--color-text-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            {ui.allQualities}
          </button>
          {(Object.keys(PATHWAY_COLORS) as Array<keyof typeof PATHWAY_COLORS>).map((key) => (
            <button
              key={key}
              onClick={() => setFilterPathway(filterPathway === key ? null : key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                filterPathway === key
                  ? "text-white"
                  : "bg-white text-[var(--color-text-secondary)] hover:shadow-md"
              }`}
              style={
                filterPathway === key
                  ? { background: PATHWAY_COLORS[key], borderColor: PATHWAY_COLORS[key] }
                  : { borderColor: `color-mix(in srgb, ${PATHWAY_COLORS[key]} 35%, white)` }
              }
            >
              {ui.pathways[key].label}
            </button>
          ))}
        </div>

        {/* Sensation Grid + Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Grid of sensation cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            {filteredSensations.map((s) => (
              <SensationCard
                key={s.id}
                sensation={s}
                isSelected={selected === s.id}
                onClick={() => handleSelect(s.id)}
                locale={locale}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            {selectedSensation ? (
              <SensationDetail sensation={selectedSensation} locale={locale} />
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 rounded-[1.5rem] bg-[var(--panel)]">
                
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                  {ui.emptyTitle}
                </h3>
                <p className="text-[var(--color-text-secondary)] max-w-sm">
                  {ui.emptySubtitle}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
