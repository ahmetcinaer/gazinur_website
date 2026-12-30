import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export function CtaBand({ title, subtitle, ctaLabel, ctaHref }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Subtle geometric droplet-route line art on right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute right-6 top-1/2 hidden h-72 w-72 -translate-y-1/2 text-white/10 md:block"
      >
        <path
          d="M160 24C160 24 64 134 64 202C64 255.019 106.981 298 160 298C213.019 298 256 255.019 256 202C256 134 160 24 160 24Z"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M74 226C116 196 168 186 248 214"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M108 274C138 218 176 164 218 112"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-balance font-heading text-2xl font-extrabold tracking-tight text-white lg:text-3xl">
            {title}
          </h2>
          <p className="text-base leading-relaxed text-slate-200">{subtitle}</p>
        </div>

        <div className="shrink-0">
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-fuel-cta px-8 py-4 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
