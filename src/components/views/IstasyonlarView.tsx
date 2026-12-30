"use client";

import { useState } from "react";
import { Clock, ExternalLink, Fuel, MapPin, Navigation, ParkingSquare } from "lucide-react";
import { getStationsContent } from "@/lib/content/stations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PageBanner } from "@/components/shared/PageBanner";
import { AppIcon } from "@/components/shared/AppIcon";
import { CtaBand } from "@/components/shared/CtaBand";

export function IstasyonlarView() {
  const { locale } = useLanguage();
  const { banner, featured, stationsSection, ctaBand } =
    getStationsContent(locale);
  const [selectedId, setSelectedId] = useState(
    stationsSection.items[0]?.id ?? "baspinar",
  );

  const activeStation =
    stationsSection.items.find((s) => s.id === selectedId) ??
    stationsSection.items[0];
  const { labels } = stationsSection;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${activeStation.lat},${activeStation.lng}&z=14&hl=${locale}&output=embed`;

  function handleShowOnMap(stationId: string) {
    setSelectedId(stationId);
    const el = document.getElementById("istasyon-harita");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        title={banner.title}
        subtitle={banner.subtitle}
        image={banner.image}
        imageAlt={banner.imageAlt}
      />

      {/* Corporate Fleet Refueling */}
      <section className="border-b border-border-soft bg-surface py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border-soft bg-surface-muted">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="h-72 w-full object-cover sm:h-[420px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {featured.eyebrow}
            </span>
            <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-ink">
              {featured.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-body">
              {featured.description}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
              {featured.tiles.map((tile) => (
                <div
                  key={tile.title}
                  className="flex flex-col gap-2 rounded-xl border border-border-soft bg-surface-muted p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white dark:border dark:border-white/15">
                    <AppIcon name={tile.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-ink">
                    {tile.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-body">
                    {tile.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Hubs: Interactive Google Maps + 6 Enriched Station Cards */}
      <section className="bg-surface-muted py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
          <div className="flex flex-col gap-2">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {stationsSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink">
              {stationsSection.title}
            </h2>
            <p className="max-w-2xl text-base text-ink-body">
              {stationsSection.subtitle}
            </p>
          </div>

          {/* Interactive Google Maps Panel */}
          <div
            id="istasyon-harita"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-white/10 bg-navy text-white shadow-sm"
          >
            <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-light">
                    {stationsSection.mapEyebrow}
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-white">
                    {stationsSection.mapTitle}
                  </h3>
                </div>
                <a
                  href={activeStation.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-station-map-cta="true"
                  className="inline-flex items-center gap-2 rounded-lg bg-fuel-cta px-4 py-2.5 font-heading text-xs font-bold text-white transition-colors hover:bg-fuel-cta-hover"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{labels.openMapCta}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div
                role="tablist"
                aria-label={stationsSection.mapTitle}
                className="flex flex-wrap gap-2"
              >
                {stationsSection.items.map((station) => {
                  const selected = station.id === activeStation.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-station-tab={station.id}
                      onClick={() => setSelectedId(station.id)}
                      className={
                        selected
                          ? "cursor-pointer rounded-lg border border-fuel bg-fuel-cta px-3.5 py-2 font-heading text-xs font-bold text-white transition-colors"
                          : "cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-heading text-xs font-semibold text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                      }
                    >
                      {station.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative h-72 bg-navy-light sm:h-80 lg:col-span-8 lg:h-[360px]">
                <iframe
                  key={`${activeStation.id}-${locale}`}
                  data-station-map-frame="true"
                  title={`${activeStation.name} — Google Maps`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col justify-between gap-5 border-t border-white/10 bg-carbon/50 p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div className="flex flex-col gap-3">
                  <span className="inline-flex self-start rounded border border-fuel/50 bg-fuel-cta/25 px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-fuel-light">
                    {labels.selectedBadge}
                  </span>
                  <h4
                    data-active-station-name="true"
                    className="font-heading text-xl font-bold text-white"
                  >
                    {activeStation.name}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {activeStation.address}
                  </p>
                  <p className="text-xs font-semibold text-fuel-light tabular-nums">
                    {activeStation.coordinates} • {activeStation.accessNote}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4 text-xs text-slate-200">
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-fuel-light" aria-hidden="true" />
                    <span>{activeStation.workingHours}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <ParkingSquare className="mt-0.5 h-4 w-4 shrink-0 text-fuel-light" aria-hidden="true" />
                    <span>{activeStation.parkingInfo}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeStation.fuelTypes.map((fuel) => (
                      <span
                        key={fuel}
                        className="rounded border border-white/15 bg-white/10 px-2 py-1 text-[11px] font-semibold text-white"
                      >
                        {fuel}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Enriched Station Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {stationsSection.items.map((station) => {
              const isSelected = station.id === activeStation.id;
              return (
                <article
                  key={station.id}
                  data-station-card={station.id}
                  className={
                    isSelected
                      ? "flex flex-col overflow-hidden rounded-xl border-2 border-fuel bg-surface transition-colors"
                      : "flex flex-col overflow-hidden rounded-xl border border-border-soft bg-surface transition-colors hover:border-fuel"
                  }
                >
                  <div className="relative h-52 w-full overflow-hidden bg-navy">
                    <img
                      src={station.image}
                      alt={station.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-3 top-3 rounded bg-navy/90 px-2.5 py-1 font-heading text-[11px] font-bold text-white tabular-nums">
                      {station.statusLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="flex flex-col gap-4">
                      <div>
                        <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-fuel-cta dark:text-fuel-light">
                          {station.regionLabel}
                        </span>
                        <h3 className="mt-1 font-heading text-xl font-bold text-ink">
                          {station.name}
                        </h3>
                      </div>

                      <dl className="flex flex-col gap-3 text-xs leading-snug text-ink-body">
                        <div className="flex items-start gap-2.5">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-fuel-cta dark:text-fuel-light"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="sr-only">{labels.location}</dt>
                            <dd className="font-semibold text-ink">{station.address}</dd>
                            <dd className="mt-0.5 text-[11px] text-ink-body">
                              {station.accessNote}
                            </dd>
                            <dd className="mt-0.5 text-[11px] font-medium text-ink-body tabular-nums">
                              {station.coordinates}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-fuel-cta dark:text-fuel-light"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-ink-body">
                              {labels.workingHours}
                            </dt>
                            <dd className="mt-0.5 font-semibold text-ink">
                              {station.workingHours}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <ParkingSquare
                            className="mt-0.5 h-4 w-4 shrink-0 text-fuel-cta dark:text-fuel-light"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-ink-body">
                              {labels.parking}
                            </dt>
                            <dd className="mt-0.5 font-semibold text-ink">
                              {station.parkingInfo}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <div className="flex flex-col gap-2 pt-1">
                        <div className="flex items-center gap-1.5 font-heading text-[10px] font-bold uppercase tracking-wider text-ink-body">
                          <Fuel className="h-3.5 w-3.5 text-fuel-cta dark:text-fuel-light" aria-hidden="true" />
                          <span>{labels.fuelTypes}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {station.fuelTypes.map((fuel) => (
                            <span
                              key={fuel}
                              className="rounded border border-border-soft bg-surface-muted px-2 py-1 text-[11px] font-semibold text-ink"
                            >
                              {fuel}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-border-soft pt-4">
                      <button
                        type="button"
                        data-show-on-map={station.id}
                        onClick={() => handleShowOnMap(station.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-heading text-xs font-bold text-ink transition-colors hover:text-fuel-cta dark:hover:text-fuel-light"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{labels.showOnMap}</span>
                      </button>

                      <a
                        href={station.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-navy px-3 py-1.5 font-heading text-xs font-bold text-ink transition-colors hover:bg-navy hover:text-white dark:border-slate-300 dark:hover:bg-white dark:hover:text-[#0B1B3D]"
                      >
                        <span>{labels.directionsCta}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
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
