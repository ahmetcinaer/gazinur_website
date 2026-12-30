"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getHomeContent } from "@/lib/content/home";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { AppIcon } from "@/components/shared/AppIcon";
import { MetricStrip } from "@/components/shared/MetricStrip";
import { CtaBand } from "@/components/shared/CtaBand";
import { RouteMapSection } from "@/components/home/RouteMapSection";

export function HomeView() {
  const { locale } = useLanguage();
  const { hero, metrics, servicesSection, routeMapSection, safetySection, ctaBand } =
    getHomeContent(locale);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-carbon text-white">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-carbon/92 via-navy/80 to-carbon/55"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-32">
          <div className="flex max-w-3xl flex-col gap-6">
            <div className="inline-flex self-start items-center gap-2 rounded border border-fuel/50 bg-fuel-cta/25 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-fuel" aria-hidden="true" />
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
                {hero.badge}
              </span>
            </div>

            <h1 className="text-balance font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {hero.title}
            </h1>

            <p className="text-pretty max-w-2xl text-base leading-relaxed text-slate-100 lg:text-lg">
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-fuel-cta px-7 py-3.5 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-lg border border-white/60 bg-white/5 px-7 py-3.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Metric Trust Strip */}
      <MetricStrip metrics={metrics} />

      {/* 3. Services 3-Col */}
      <section className="border-b border-border-soft bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {servicesSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              {servicesSection.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {servicesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
            {servicesSection.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col justify-between gap-6 rounded-xl border border-border-soft bg-surface p-8 transition-colors hover:border-fuel"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white dark:border dark:border-white/15">
                    <AppIcon name={card.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-body">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-fuel-cta dark:text-fuel-light transition-colors hover:text-ink dark:hover:text-white"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Türkiye Route Map (with Google Maps toggle & route link) */}
      <RouteMapSection
        eyebrow={routeMapSection.eyebrow}
        title={routeMapSection.title}
        subtitle={routeMapSection.subtitle}
        liveLabel={routeMapSection.liveLabel}
        schematicTabLabel={routeMapSection.schematicTabLabel}
        googleMapsTabLabel={routeMapSection.googleMapsTabLabel}
        openRouteLabel={routeMapSection.openRouteLabel}
        avgDeliveryLabel={routeMapSection.avgDeliveryLabel}
        mainTerminalLabel={routeMapSection.mainTerminalLabel}
        onTimeLabel={routeMapSection.onTimeLabel}
        centerNodeLabel={routeMapSection.centerNodeLabel}
        corridors={routeMapSection.corridors}
      />

      {/* 5. HSE & Quality Split */}
      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border-soft bg-surface-muted">
              <img
                src={safetySection.image}
                alt={safetySection.imageAlt}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {safetySection.eyebrow}
            </span>
            <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              {safetySection.title}
            </h2>
            <p className="text-pretty text-base leading-relaxed text-ink-body">
              {safetySection.description}
            </p>

            <ul className="flex flex-col gap-4 pt-1">
              {safetySection.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-semibold text-ink"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-fuel-cta dark:text-fuel-light"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={safetySection.ctaHref}
                className="inline-flex items-center justify-center rounded-lg border-2 border-navy dark:border-slate-300 px-6 py-3 font-heading text-sm font-bold text-ink transition-colors hover:bg-navy hover:text-white dark:hover:bg-white dark:hover:text-[#0B1B3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {safetySection.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Band */}
      <CtaBand
        title={ctaBand.title}
        subtitle={ctaBand.subtitle}
        ctaLabel={ctaBand.ctaLabel}
        ctaHref={ctaBand.ctaHref}
      />
    </>
  );
}
