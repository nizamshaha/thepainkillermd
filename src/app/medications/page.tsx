"use client";

import { medications } from "@/data/medications";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/apple/PageHero";
import Catalog from "@/components/apple/Catalog";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { SUBPAGES_UI } from "@/data/subpagesI18n";

export default function MedicationsPage() {
  const t = useT();
  const { locale } = useLocale();
  const ui = (SUBPAGES_UI[locale] || SUBPAGES_UI.en).medicationsPage;
  return (
    <>
      <Breadcrumbs items={[{ label: t("nav.medications") }]} />
      <PageHero kicker={ui.kicker} title={t("index.painMedications")} subtitle={t("index.nonPrescriptive")}>
        <span className="disclaimer-badge">{t("index.eduDisclaimer")}</span>
      </PageHero>
      <Catalog
        items={medications.map((m) => ({ href: `/medications/${m.slug}`, title: m.name, desc: m.mechanism, group: m.category }))}
        groupLabels={ui.categoryLabels}
        placeholder={ui.searchPlaceholder}
        ctaLabel={t("common.learnMore")}
      />
    </>
  );
}
