"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { getQualityContent } from "@/lib/content/quality";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { AppIcon } from "@/components/shared/AppIcon";
import { SupplierPackageBox } from "@/components/quality/SupplierPackageBox";

export function KaliteView() {
  const { locale } = useLanguage();
  const { banner, certificatesSection, hseSection, supplierBox } =
    getQualityContent(locale);

  return (
    <>
      <PageBanner
        breadcrumbs={banner.breadcrumbs}
        title={banner.title}
        subtitle={banner.subtitle}
        image={banner.image}
        imageAlt={banner.imageAlt}
      />

      <section className="border-b border-border-soft bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {certificatesSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              {certificatesSection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {certificatesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificatesSection.items.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-6 rounded-xl border border-border-soft bg-surface p-7 transition-colors hover:border-fuel"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white dark:border dark:border-white/15">
                      <AppIcon name={doc.icon} className="h-6 w-6" />
                    </div>
                    <span className="rounded bg-surface-muted px-2.5 py-1 font-heading text-xs font-bold text-ink tabular-nums">
                      {doc.code}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-fuel-cta dark:text-fuel-light">
                      {doc.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-ink">
                      {doc.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-body">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border-soft pt-4">
                  <span className="text-xs font-medium text-ink-body tabular-nums">
                    PDF • {doc.fileSize}
                  </span>
                  <a
                    href={doc.fileUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy dark:border-slate-300 px-3.5 py-2 font-heading text-xs font-bold text-ink transition-colors hover:bg-navy hover:text-white dark:hover:bg-white dark:hover:text-[#0B1B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{certificatesSection.downloadLabel}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {hseSection.eyebrow}
            </span>
            <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink">
              {hseSection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {hseSection.description}
            </p>
            <ul className="flex flex-col gap-3 pt-2">
              {hseSection.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm font-semibold text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={hseSection.policyLink.href}
                className="inline-flex items-center gap-2 font-heading text-sm font-bold text-ink transition-colors hover:text-fuel-cta dark:hover:text-fuel-light"
              >
                <span>{hseSection.policyLink.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SupplierPackageBox
              eyebrow={supplierBox.eyebrow}
              title={supplierBox.title}
              description={supplierBox.description}
            />
          </div>
        </div>
      </section>
    </>
  );
}
