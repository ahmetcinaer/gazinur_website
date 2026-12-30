"use client";

import { CheckCircle2 } from "lucide-react";
import { getServicesContent } from "@/lib/content/services";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { CtaBand } from "@/components/shared/CtaBand";

export function HizmetlerimizView() {
  const { locale } = useLanguage();
  const { banner, items, workflow, ctaBand } = getServicesContent(locale);

  return (
    <>
      <PageBanner
        breadcrumbs={banner.breadcrumbs}
        title={banner.title}
        subtitle={banner.subtitle}
        image={banner.image}
        imageAlt={banner.imageAlt}
      />

      <section className="border-b border-border-soft bg-surface py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-20 px-4 sm:px-6">
          {items.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={
                  service.reverse
                    ? "flex flex-col gap-5 lg:order-2 lg:col-span-6"
                    : "flex flex-col gap-5 lg:col-span-6"
                }
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light tabular-nums">
                    {service.code} / {service.category}
                  </span>
                  {service.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded border border-border-soft bg-surface-muted px-2.5 py-1 font-heading text-xs font-bold text-ink tabular-nums"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink">
                  {service.title}
                </h2>

                <p className="text-pretty text-base leading-relaxed text-ink-body">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 rounded-lg border border-border-soft bg-surface-muted p-3.5 text-sm font-semibold text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-fuel-cta dark:text-fuel-light"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={
                  service.reverse ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"
                }
              >
                <div className="overflow-hidden rounded-xl border border-border-soft bg-surface-muted">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-72 w-full object-cover sm:h-96"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {workflow.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              {workflow.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {workflow.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.steps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col gap-3 rounded-xl border border-border-soft bg-surface p-6"
              >
                <span className="font-heading text-3xl font-bold text-fuel-cta dark:text-fuel-light tabular-nums">
                  {step.step}
                </span>
                <h3 className="font-heading text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={ctaBand.title}
        subtitle={ctaBand.subtitle}
        ctaLabel={ctaBand.ctaLabel}
        ctaHref={ctaBand.ctaHref}
      />
    </>
  );
}
