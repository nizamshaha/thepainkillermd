"use client";

import { procedures } from "@/data/procedures";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/apple/PageHero";
import Catalog from "@/components/apple/Catalog";
import Button from "@/components/ui/Button";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { SUBPAGES_UI } from "@/data/subpagesI18n";

export default function ProceduresPage() {
  const t = useT();
  const { locale } = useLocale();
  const ui = (SUBPAGES_UI[locale] || SUBPAGES_UI.en).proceduresPage;
  return (
    <>
      <Breadcrumbs items={[{ label: t("nav.procedures") }]} />
      <PageHero kicker={ui.kicker} title={t("index.painProcedures")} subtitle={t("index.imageGuided")}>
        <Button label={t("hero.cta.primary")} href="/#book" variant="primary" />
      </PageHero>
      <Catalog
        items={procedures.map((p) => ({ href: `/procedures/${p.slug}`, title: p.name, desc: p.description, group: p.category }))}
        groupLabels={ui.categoryLabels}
        placeholder={ui.searchPlaceholder}
        ctaLabel={t("common.learnMore")}
      />
    </>
  );
}
