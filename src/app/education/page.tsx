"use client";

import { useState } from "react";
import Link from "next/link";
import Glyph from "@/components/ui/Glyph";
import { articles } from "@/data/articles";
import { conditions } from "@/data/conditions";
import { procedures } from "@/data/procedures";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { SUBPAGES_UI } from "@/data/subpagesI18n";

const categories = [
  { name: "Spine", icon: "🦴", description: "Understanding spinal conditions, disc problems, and back pain." },
  { name: "Nerve Pain", icon: "⚡", description: "Neuropathic pain mechanisms, nerve compression, and radiating pain." },
  { name: "Joint Pain", icon: "🦵", description: "Osteoarthritis, joint degeneration, and joint pain management." },
  { name: "Chronic Pain", icon: "🧠", description: "Central sensitization, pain neuroscience, and living with chronic pain." },
  { name: "Pain Procedures", icon: "💉", description: "Interventional procedures, injections, and ablation techniques." },
  { name: "Pain Medicines", icon: "💊", description: "Medication education and pharmacological pain management." },
];

const CATEGORY_ALIASES: Record<string, string[]> = {
  Spine: ["Spine"],
  "Nerve Pain": ["Nerve Pain", "Spine"],
  "Joint Pain": ["Joint Pain"],
  "Chronic Pain": ["Chronic Pain"],
  "Pain Procedures": ["Procedures", "Pain Procedures"],
  "Pain Medicines": ["Medications", "Pain Medicines"],
};

export default function EducationPage() {
  const t = useT();
  const { locale } = useLocale();
  const ui = (SUBPAGES_UI[locale] || SUBPAGES_UI.en).educationPage;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const visibleArticles = activeCategory
    ? articles.filter((a) => (CATEGORY_ALIASES[activeCategory] || [activeCategory]).includes(a.category))
    : articles;

  return (
    <>
      <Breadcrumbs items={[{ label: t("nav.education") }]} />

      <section className="page-stage text-white pt-20 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-4">{t("education.title")}</h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            {ui.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-12 reveal">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="text-2xl text-[var(--color-text-primary)]">{t("index.browseByCategory")}</h2>
            {activeCategory && (
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className="text-sm font-semibold text-[var(--purple)] hover:underline min-h-[44px] px-2"
              >
                {ui.clearFilter}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.name;
              const locCat = ui.categories[cat.name];
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCategory(isSelected ? null : cat.name)}
                  aria-pressed={isSelected}
                  className={`text-left p-6 rounded-[1.5rem] transition-all reveal lift ${
                    isSelected
                      ? "bg-[var(--mist)] ring-2 ring-[var(--purple)] shadow-[var(--shadow-md)]"
                      : "bg-white ring-1 ring-[var(--hairline)]"
                  }`}
                >
                  <span className="mb-3 h-11 w-11 rounded-full bg-[var(--lavender)] text-[var(--purple)] flex items-center justify-center">
                    <Glyph e={cat.icon} />
                  </span>
                  <h3 className="font-bold text-[var(--color-text-primary)] mb-1">{locCat?.label || cat.name}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">{locCat?.description || cat.description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Educational Articles */}
        <section className="mb-12 reveal" aria-labelledby="edu-articles-heading">
          <h2 id="edu-articles-heading" className="text-2xl text-[var(--color-text-primary)] mb-6">
            {activeCategory ? (ui.categories[activeCategory]?.label || activeCategory) : t("education.title")}
          </h2>
          {visibleArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {visibleArticles.map((a) => (
                <Link
                  key={a.slug}
                  href={`/education/${a.slug}`}
                  className="group p-6 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] hover:bg-white transition-all flex flex-col lift"
                >
                  <p className="text-xs font-semibold text-[var(--purple)]">
                    {a.category} · {a.readTime} read
                  </p>
                  <h3 className="mt-2 font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-clinical-600)] mb-2">
                    {a.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed overflow-hidden line-clamp-3">
                    {a.excerpt}
                  </p>
                  <span className="mt-auto pt-4 text-sm font-medium text-[var(--color-clinical-600)]">
                    {t("common.readMore")} →
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 rounded-[1.5rem] bg-[var(--mist)] ring-1 ring-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[var(--color-text-secondary)]">
                Explore our dedicated {activeCategory} guides across conditions, procedures, and medications.
              </p>
              <Link
                href={activeCategory === "Pain Medicines" ? "/medications" : activeCategory === "Pain Procedures" ? "/procedures" : "/conditions"}
                className="text-sm font-semibold text-[var(--purple)] hover:underline shrink-0"
              >
                Browse {activeCategory} →
              </Link>
            </div>
          )}
        </section>

        <section className="mb-12 reveal">
          <h2 className="text-2xl text-[var(--color-text-primary)] mb-6">{t("index.featuredConditions")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {conditions.slice(0, 4).map((c) => (
              <Link key={c.slug} href={`/conditions/${c.slug}`} className="group p-5 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-white transition-all reveal lift flex flex-col">
                <h3 className="font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-clinical-600)] mb-2">{c.name}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed overflow-hidden line-clamp-2">{c.overview}</p>
                <span className="mt-auto pt-3 inline-block text-sm font-medium text-[var(--color-clinical-600)]">{t("common.learnMore")} →</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl text-[var(--color-text-primary)] mb-6">{t("index.featuredProcedures")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {procedures.slice(0, 4).map((p) => (
              <Link key={p.slug} href={`/procedures/${p.slug}`} className="group p-5 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-white transition-all reveal lift flex flex-col">
                <h3 className="font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-clinical-600)] mb-2">{p.name}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed overflow-hidden line-clamp-2">{p.description}</p>
                <span className="mt-auto pt-3 inline-block text-sm font-medium text-[var(--color-clinical-600)]">{t("common.learnMore")} →</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
