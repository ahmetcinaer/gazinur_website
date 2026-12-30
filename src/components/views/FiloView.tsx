"use client";

import { CheckCircle2 } from "lucide-react";
import { getFleetContent } from "@/lib/content/fleet";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { MetricStrip } from "@/components/shared/MetricStrip";
import { CtaBand } from "@/components/shared/CtaBand";

export function FiloView() {
  const { locale } = useLanguage();
  const { banner, metrics, inventorySection, telemetrySection, ctaBand } =
    getFleetContent(locale);

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        title={banner.title}
        subtitle={banner.subtitle}
        image={banner.image}
        imageAlt={banner.imageAlt}
      />

      <MetricStrip metrics={metrics} />

      <section className="border-b border-border-soft bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {inventorySection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              {inventorySection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {inventorySection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {inventorySection.classes.map((cls) => (
              <article
                key={cls.id}
                className="flex flex-col justify-between gap-6 rounded-xl border border-border-soft bg-surface p-7"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
                    {cls.eyebrow}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-ink tabular-nums">
                    {cls.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-body">
                    {cls.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-soft pt-4 text-xs font-bold tabular-nums">
                  <span className="rounded bg-surface-muted px-2.5 py-1 text-ink">
                    {cls.compartmentsBadge}
                  </span>
                  <span className="rounded bg-navy px-2.5 py-1 text-white">
                    {cls.countBadge}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="overflow-hidden rounded-xl border border-border-soft bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="border-b border-white/10 bg-navy text-white">
                  <tr>
                    {inventorySection.tableHeaders.map((header, idx) => (
                      <th
                        key={header}
                        className={`px-5 py-4 font-heading text-xs font-bold uppercase tracking-wider ${
                          idx === 5 ? "text-right" : ""
                        }`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-soft">
                  {inventorySection.rows.map((row) => (
                    <tr
                      key={row.vehicleClass}
                      className="transition-colors hover:bg-surface-muted/70"
                    >
                      <td className="px-5 py-4 font-heading font-bold text-ink">
                        {row.vehicleClass}
                      </td>
                      <td className="px-5 py-4 text-ink-body">{row.material}</td>
                      <td className="px-5 py-4 font-semibold text-ink tabular-nums">
                        {row.capacity}
                      </td>
                      <td className="px-5 py-4 text-ink-body tabular-nums">
                        {row.compartments}
                      </td>
                      <td className="px-5 py-4 text-ink-body">
                        {row.dischargeEquipment}
                      </td>
                      <td className="px-5 py-4 text-right font-heading font-bold text-fuel-cta dark:text-fuel-light tabular-nums">
                        {row.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {telemetrySection.eyebrow}
            </span>
            <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink">
              {telemetrySection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {telemetrySection.description}
            </p>

            <ul className="flex flex-col gap-4 pt-1">
              {telemetrySection.features.map((feat) => (
                <li
                  key={feat.title}
                  className="flex items-start gap-3 rounded-lg border border-border-soft bg-surface-muted p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed text-ink-body">
                    <strong className="font-heading font-bold text-ink">
                      {feat.title}:
                    </strong>{" "}
                    {feat.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border-soft bg-surface-muted">
              <img
                src={telemetrySection.image}
                alt={telemetrySection.imageAlt}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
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
