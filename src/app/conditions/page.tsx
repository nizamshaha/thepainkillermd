"use client";

import { conditions } from "@/data/conditions";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/apple/PageHero";
import Catalog from "@/components/apple/Catalog";
import Button from "@/components/ui/Button";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { SUBPAGES_UI } from "@/data/subpagesI18n";

export default function ConditionsPage() {
  const t = useT();
  const { locale } = useLocale();
  const ui = (SUBPAGES_UI[locale] || SUBPAGES_UI.en).conditionsPage;
  return (
    <>
      <Breadcrumbs items={[{ label: t("nav.conditions") }]} />
      <PageHero kicker={ui.kicker} title={t("index.painConditions")} subtitle={t("index.evidenceBased")}>
        <Button label={ui.notSureCta} href="/pain-navigator" variant="outline" />
      </PageHero>
      <Catalog
        items={conditions.map((c) => ({ href: `/conditions/${c.slug}`, title: c.name, desc: c.overview, group: c.category }))}
        groupLabels={ui.categoryLabels}
        placeholder={ui.searchPlaceholder}
        ctaLabel={t("common.readMore")}
      />
    </>
  );
}
