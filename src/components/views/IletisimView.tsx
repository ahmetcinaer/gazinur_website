"use client";

import { Suspense } from "react";
import {
  Building2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getSiteConfig } from "@/lib/content/site";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { QuoteForm } from "@/components/contact/QuoteForm";

function QuoteFormFallback() {
  return (
    <div className="rounded-xl border border-border-soft bg-surface p-8 text-sm text-ink-body">
      ...
    </div>
  );
}

export function IletisimView() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const site = getSiteConfig(locale);
  const { contact } = site;

  return (
    <>
      <PageBanner
        eyebrow={
          isEn
            ? "CONTACT & QUOTE • B2B DISPATCH DESK"
            : "İLETİŞİM & TEKLİF AL • B2B OPERASYON MASASI"
        }
        title={
          isEn
            ? "Corporate Quotes & Operations Contact"
            : "Kurumsal Teklif ve Operasyon İletişimi"
        }
        subtitle={
          isEn
            ? "Reach our operations team directly for wholesale fuel supply, ADR tanker logistics, and corporate Fleet Card agreements."
            : "Toptan akaryakıt tedariki, ADR tanker taşımacılığı ve kurumsal filo kartı anlaşmaları için uzman operasyon ekibimizle doğrudan iletişime geçin."
        }
        image="/images/banner-iletisim.jpg"
        imageAlt={
          isEn
            ? "Gazinur Petrol Lojistik 24/7 dispatch and control center"
            : "Gazinur Petrol Lojistik 7/24 sevkiyat ve operasyon kontrol merkezi"
        }
      />

      <section className="bg-surface-muted py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-6 rounded-xl border border-border-soft bg-surface p-6 sm:p-8">
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
                  {isEn ? "HEADQUARTERS & REGISTRY" : "MERKEZ OFİS & KÜNYE"}
                </span>
                <h2 className="font-heading text-2xl font-bold text-ink">
                  {site.legalName}
                </h2>
              </div>

              <dl className="flex flex-col gap-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light" aria-hidden="true" />
                  <div>
                    <dt className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                      {isEn ? "Address" : "Adres"}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-body">
                      {contact.fullAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light" aria-hidden="true" />
                  <div>
                    <dt className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                      {isEn ? "Phone" : "Telefon"}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={contact.phoneHref}
                        className="font-heading text-base font-bold text-ink tabular-nums transition-colors hover:text-fuel-cta dark:hover:text-fuel-light"
                      >
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light" aria-hidden="true" />
                  <div>
                    <dt className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                      {isEn ? "Email" : "E-posta"}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={contact.emailHref}
                        className="font-semibold text-ink transition-colors hover:text-fuel-cta dark:hover:text-fuel-light"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light" aria-hidden="true" />
                  <div>
                    <dt className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                      {isEn ? "Working Hours" : "Çalışma Saatleri"}
                    </dt>
                    <dd className="mt-0.5 text-ink-body tabular-nums">
                      {contact.workingHours}
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-border-soft pt-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-body">
                        {isEn ? "Tax Office / No" : "Vergi Dairesi / No"}
                      </dt>
                      <dd className="mt-0.5 font-heading text-xs font-bold text-ink tabular-nums">
                        {contact.taxOfficeAndNo}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-body">
                        {isEn ? "Registry / MERSIS" : "Ticaret Sicil / MERSİS"}
                      </dt>
                      <dd className="mt-0.5 font-heading text-xs font-bold text-ink tabular-nums">
                        {contact.mersisNo}
                      </dd>
                    </div>
                  </div>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-navy text-white">
              <div className="relative h-64 w-full overflow-hidden bg-navy-light">
                <iframe
                  key={locale}
                  data-hq-map-frame="true"
                  title={
                    isEn
                      ? "Gazinur Operations Center — Başpınar OIZ Google Maps"
                      : "Gazinur Operasyon Merkezi — Başpınar OSB Google Maps"
                  }
                  src={`https://maps.google.com/maps?q=37.1482,37.3195&z=15&hl=${locale}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col gap-3 p-6">
                <div className="font-heading text-lg font-bold text-white">
                  {isEn
                    ? "Gazinur Operations Center — Başpınar OIZ"
                    : "Gazinur Operasyon Merkezi — Başpınar OSB"}
                </div>
                <div className="text-xs text-slate-300 tabular-nums">
                  {contact.coordinates}
                </div>
                <div className="text-xs font-semibold text-fuel-light tabular-nums">
                  {contact.highwayExit}
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=37.1482,37.3195"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-fuel-cta px-4 py-2.5 font-heading text-xs font-bold text-white transition-colors hover:bg-fuel-cta-hover"
                  >
                    <span>{isEn ? "Google Maps Directions" : "Google Maps Yol Tarifi Al"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 font-heading text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <span>{isEn ? "Open in Google Maps" : "Google Maps'te Aç"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
