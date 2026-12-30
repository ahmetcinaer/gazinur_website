"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { getLegalPage } from "@/lib/content/legal";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LegalView({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const page = getLegalPage(slug, locale);

  if (!page) {
    return null;
  }

  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
          <nav
            aria-label={locale === "en" ? "Breadcrumb" : "Sayfa yolu"}
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            <Link href="/" className="hover:text-white">
              {locale === "en" ? "Home" : "Ana Sayfa"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-fuel" aria-hidden="true" />
            <span className="text-fuel-light">{page.eyebrow}</span>
          </nav>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            {page.summary}
          </p>
          <div className="mt-4 text-xs font-medium text-slate-300 tabular-nums">
            {locale === "en" ? "Last Updated:" : "Son Güncelleme:"} {page.updatedAt}
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-14 lg:py-20">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 sm:px-6">
          <article className="flex flex-col gap-8 rounded-xl border border-border-soft bg-surface p-6 sm:p-10">
            {page.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-heading text-xl font-bold text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-sm leading-relaxed text-ink-body sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-1 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-body sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-heading text-sm font-bold text-ink transition-colors hover:text-fuel-cta dark:hover:text-fuel-light"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{locale === "en" ? "Back to Home" : "Ana Sayfaya Dön"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
