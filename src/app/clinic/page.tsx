"use client";

import Glyph from "@/components/ui/Glyph";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { useT } from "@/lib/useT";
import { useLocale } from "@/lib/LanguageContext";
import { SUBPAGES_UI } from "@/data/subpagesI18n";

export default function ClinicPage() {
  const t = useT();
  const { locale } = useLocale();
  const ui = (SUBPAGES_UI[locale] || SUBPAGES_UI.en).clinicPage;
  return (
    <>
      <Breadcrumbs items={[{ label: t("nav.clinic") }]} />

      <section className="page-stage text-white pt-20 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-4">{t("clinic.title")}</h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            {ui.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-12 reveal">
          <h2 className="text-2xl text-[var(--color-text-primary)] mb-6 text-center">{t("clinic.firstVisit")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {ui.firstVisitSteps.map((s) => (
              <div key={s.step} className="p-4 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] text-center reveal">
                <div className="w-10 h-10 rounded-full bg-[var(--color-clinical-500)] text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">
                  {s.step}
                </div>
                <h4 className="font-bold text-[var(--color-text-primary)] text-sm mb-1">{s.title}</h4>
                <p className="text-xs text-[var(--color-text-secondary)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] reveal">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4"><Glyph e="📍" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> {t("clinic.location")}</h3>
            <p className="text-[var(--color-text-secondary)] font-medium">{ui.address}</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">{ui.hospitalNote}</p>
          </div>
          <div className="p-6 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] reveal">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4"><Glyph e="🕐" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> {t("clinic.hours")}</h3>
            <p className="text-[var(--color-text-secondary)]">{ui.hours}</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">{ui.closedNote}</p>
          </div>
          <div className="p-6 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] reveal">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4"><Glyph e="🏥" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> {t("clinic.facilities")}</h3>
            <ul className="space-y-1.5 text-sm text-[var(--color-text-secondary)]">
              <li>• Fluoroscopy-guided procedure suite</li>
              <li>• Ultrasound-guided injection capabilities</li>
              <li>• Comfortable consultation rooms</li>
              <li>• Recovery area</li>
            </ul>
          </div>
          <div className="p-6 rounded-[1.5rem] ring-1 ring-[var(--hairline)] bg-[var(--mist)] reveal">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4"><Glyph e="📞" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> {t("clinic.contact")}</h3>
            <div className="space-y-2">
              <a href="tel:+919769682366" className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-clinical-600)] transition-colors">
                <Glyph e="📞" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> Phone: +91 97696 82366
              </a>
              <a href="https://wa.me/919769682366" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-clinical-600)] transition-colors">
                <Glyph e="💬" className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em]" /> WhatsApp: +91 97696 82366
              </a>
            </div>
          </div>
        </section>

        <section id="book" className="mb-12 p-8 rounded-[1.75rem] reveal page-stage text-white text-center">
          <h2 className="text-2xl mb-3">{t("clinic.bookNow")}</h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Schedule a consultation with Dr. Shahnawaz F Shah for personalized pain evaluation and treatment planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              label={t("cta.call")}
              icon={<Glyph e="📞" className="inline-block w-[1.1em] h-[1.1em]" />}
              href="tel:+919769682366"
              variant="light"
              size="lg"
            />
            <Button
              label={t("cta.whatsapp")}
              icon={<Glyph e="💬" className="inline-block w-[1.1em] h-[1.1em]" />}
              href="https://wa.me/919769682366"
              variant="whatsapp"
              size="lg"
              newTab={true}
            />
          </div>
        </section>
      </div>
    </>
  );
}
