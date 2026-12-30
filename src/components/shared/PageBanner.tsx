"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({
  image,
  imageAlt,
  title,
  subtitle,
  eyebrow,
  breadcrumbs,
}: PageBannerProps) {
  const { locale } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-carbon/65"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex max-w-3xl flex-col gap-5">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <nav
              aria-label={locale === "en" ? "Breadcrumb" : "Sayfa yolu"}
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-200 uppercase"
            >
              {breadcrumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-fuel" aria-hidden="true" />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-fuel-light">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : eyebrow ? (
            <div className="inline-flex self-start items-center gap-2 rounded border border-fuel/50 bg-fuel-cta/20 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-fuel" aria-hidden="true" />
              <span className="font-heading text-xs font-bold tracking-wider text-white uppercase">
                {eyebrow}
              </span>
            </div>
          ) : null}

          <h1 className="text-balance font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="text-pretty max-w-2xl text-base leading-relaxed text-slate-200 lg:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
