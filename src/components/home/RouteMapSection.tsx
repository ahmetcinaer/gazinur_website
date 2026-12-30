"use client";

import { useState } from "react";
import { ExternalLink, Map as MapIcon, Route } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { RouteCorridor } from "@/types/content";

interface RouteMapSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  liveLabel?: string;
  schematicTabLabel?: string;
  googleMapsTabLabel?: string;
  openRouteLabel?: string;
  avgDeliveryLabel?: string;
  mainTerminalLabel?: string;
  onTimeLabel?: string;
  centerNodeLabel?: string;
  corridors: RouteCorridor[];
}

export function RouteMapSection({
  eyebrow,
  title,
  subtitle,
  liveLabel = "CANLI ROTA HARİTASI",
  schematicTabLabel = "Koridor Şeması",
  googleMapsTabLabel = "Google Maps",
  openRouteLabel = "Google Maps'te Rotayı Aç",
  avgDeliveryLabel = "Ortalama Teslim",
  mainTerminalLabel = "Ana Terminal",
  onTimeLabel = "Zamanında Teslim",
  centerNodeLabel = "Gaziantep (Merkez)",
  corridors,
}: RouteMapSectionProps) {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState<RouteCorridor["id"]>(
    corridors[0]?.id ?? "guney",
  );
  const [mapMode, setMapMode] = useState<"schematic" | "google">("schematic");

  const active =
    corridors.find((corridor) => corridor.id === activeId) ?? corridors[0];

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    active.googleMapsEmbedQuery,
  )}&z=6&hl=${locale}&output=embed`;

  return (
    <section className="border-b border-border-soft bg-surface-muted py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
              {eyebrow}
            </span>
            <h2 className="text-balance font-heading text-3xl font-extrabold tracking-tight text-ink">
              {title}
            </h2>
          </div>

          <p className="text-base leading-relaxed text-ink-body">{subtitle}</p>

          <div
            className="flex flex-col gap-3"
            role="tablist"
            aria-label={title}
          >
            {corridors.map((corridor) => {
              const selected = corridor.id === active.id;
              return (
                <button
                  key={corridor.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-route={corridor.id}
                  onClick={() => setActiveId(corridor.id)}
                  className={
                    selected
                      ? "flex cursor-pointer items-center justify-between gap-4 rounded-xl border-2 border-fuel bg-surface p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                      : "flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border-soft bg-surface p-4 text-left transition-colors hover:border-navy dark:border-slate-300 dark:hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  }
                >
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-bold text-ink">
                      {corridor.title}
                    </div>
                    <div className="mt-0.5 text-xs text-ink-body">
                      {corridor.summary}
                    </div>
                  </div>
                  <span
                    className={
                      selected
                        ? "shrink-0 font-heading text-xs font-bold text-fuel-cta dark:text-fuel-light tabular-nums"
                        : "shrink-0 font-heading text-xs font-bold text-ink-body tabular-nums"
                    }
                  >
                    {corridor.vehicleCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-xl border border-white/10 bg-navy p-6 text-white sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex flex-col">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-fuel-light">
                {liveLabel}
              </span>
              <span
                id="route-title"
                className="font-heading text-lg font-bold text-white"
              >
                {active.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label={liveLabel}
                className="inline-flex rounded-lg border border-white/20 bg-white/5 p-0.5 text-xs font-bold"
              >
                <button
                  type="button"
                  data-map-mode="schematic"
                  aria-pressed={mapMode === "schematic"}
                  onClick={() => setMapMode("schematic")}
                  className={
                    mapMode === "schematic"
                      ? "inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[#0B1B3D]"
                      : "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-white/80 hover:text-white"
                  }
                >
                  <Route className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{schematicTabLabel}</span>
                </button>
                <button
                  type="button"
                  data-map-mode="google"
                  aria-pressed={mapMode === "google"}
                  onClick={() => setMapMode("google")}
                  className={
                    mapMode === "google"
                      ? "inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[#0B1B3D]"
                      : "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-white/80 hover:text-white"
                  }
                >
                  <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{googleMapsTabLabel}</span>
                </button>
              </div>
              <span
                id="route-badge"
                className="rounded bg-white/10 px-3 py-1.5 text-xs font-semibold text-white tabular-nums"
              >
                {active.dailyTripsBadge}
              </span>
            </div>
          </div>

          {mapMode === "google" ? (
            <div className="h-[260px] overflow-hidden rounded-lg border border-white/10 bg-navy-light sm:h-[300px]">
              <iframe
                key={`${active.id}-${locale}`}
                data-route-map-frame="true"
                title={`${active.title} — Google Maps`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-lg border border-white/10 bg-carbon/60 p-4 sm:p-6">
              <svg
                viewBox="0 0 800 320"
                className="h-auto w-full"
                role="img"
                aria-label={active.title}
              >
                <path
                  d="M55,105 L160,82 L275,78 L420,72 L570,68 L715,82 L755,145 L725,215 L635,235 L520,230 L420,245 L300,260 L185,250 L95,215 L45,165 Z"
                  fill="#132957"
                  stroke="#243B6B"
                  strokeWidth="2"
                />
                <path
                  d="M165,115 L290,155 L425,195 L535,205"
                  stroke="#475569"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
                <path
                  d="M365,220 L460,210 L535,205 L625,200"
                  stroke="#475569"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
                <path
                  d="M165,115 L220,145 L290,155"
                  stroke="#475569"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
                <path
                  id="active-route-line"
                  d={active.svgPath}
                  stroke="#F05A22"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="165" cy="115" r="6" fill="#FFFFFF" />
                <text x="165" y="98" fill="#CBD5E1" fontSize="13" fontWeight="600" textAnchor="middle">
                  İzmit
                </text>
                <circle cx="290" cy="155" r="6" fill="#FFFFFF" />
                <text x="290" y="138" fill="#CBD5E1" fontSize="13" fontWeight="600" textAnchor="middle">
                  Ankara
                </text>
                <circle cx="365" cy="220" r="6" fill="#F05A22" />
                <text x="365" y="244" fill="#FFFFFF" fontSize="13" fontWeight="700" textAnchor="middle">
                  Mersin
                </text>
                <circle cx="535" cy="205" r="9" fill="#F05A22" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="535" y="184" fill="#FFFFFF" fontSize="13" fontWeight="700" textAnchor="middle">
                  {centerNodeLabel}
                </text>
                <circle cx="625" cy="200" r="6" fill="#F05A22" />
                <text x="635" y="224" fill="#FFFFFF" fontSize="13" fontWeight="600" textAnchor="middle">
                  Şanlıurfa
                </text>
              </svg>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 pt-1 text-center sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-300">{avgDeliveryLabel}</div>
              <div
                id="route-time"
                className="mt-0.5 font-heading text-base font-bold text-white tabular-nums"
              >
                {active.deliveryTime}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-300">{mainTerminalLabel}</div>
              <div
                id="route-terminal"
                className="mt-0.5 font-heading text-base font-bold text-white"
              >
                {active.mainTerminal}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs text-slate-300">{onTimeLabel}</div>
              <div className="mt-0.5 font-heading text-base font-bold text-fuel-light tabular-nums">
                {active.onTimeRate}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <a
              href={active.googleMapsDirUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-route-directions-link="true"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 font-heading text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <span>{openRouteLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
