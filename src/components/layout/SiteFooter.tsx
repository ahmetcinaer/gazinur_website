"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/content/site";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function SiteFooter() {
  const { locale } = useLanguage();
  const site = getSiteConfig(locale);

  return (
    <footer className="border-t border-white/10 bg-carbon text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-b border-white/10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img src={site.logoPath} alt="gazi nur" className="h-8 w-auto" />
          </Link>
          <p className="text-sm leading-relaxed text-slate-400">
            {site.footerSummary}
          </p>
        </div>

        {/* Column 2: Quick menu */}
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-white">
            {site.quickMenuTitle}
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {site.quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal */}
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-white">
            {site.legalMenuTitle}
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {site.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-xs font-bold uppercase tracking-widest text-white">
            {site.contactMenuTitle}
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fuel" aria-hidden="true" />
              <span>{site.contact.shortAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-fuel" aria-hidden="true" />
              <a
                href={site.contact.phoneHref}
                className="font-semibold text-white transition-colors hover:text-fuel-light tabular-nums"
              >
                {site.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-fuel" aria-hidden="true" />
              <a
                href={site.contact.emailHref}
                className="transition-colors hover:text-white"
              >
                {site.contact.email}
              </a>
            </li>
            <li className="pt-1">
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-fuel-light transition-colors hover:text-white hover:underline"
              >
                <span>{site.contactPageLinkLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
        <span>{site.copyright}</span>
        <span>{site.complianceNote}</span>
      </div>
    </footer>
  );
}
