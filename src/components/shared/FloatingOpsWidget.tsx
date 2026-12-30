"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, PhoneCall, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getExtrasContent } from "@/lib/content/extras";
import { getSiteConfig } from "@/lib/content/site";

export function FloatingOpsWidget() {
  const { locale } = useLanguage();
  const text = getExtrasContent(locale).floatingOps;
  const site = getSiteConfig(locale);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const whatsappUrl = `https://wa.me/903423370000?text=${encodeURIComponent(
    text.whatsappMessage,
  )}`;

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      {open && (
        <div
          id="ops-quick-menu"
          role="dialog"
          aria-label={text.title}
          className="w-72 overflow-hidden rounded-xl border border-white/15 bg-navy text-white shadow-2xl sm:w-80"
        >
          <div className="flex items-start justify-between border-b border-white/10 bg-carbon px-5 py-4">
            <div>
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{text.title}</span>
              </div>
              <p className="mt-0.5 text-xs text-slate-300">{text.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={text.closeAria}
              className="cursor-pointer rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-2 p-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-colors hover:border-emerald-400/60 hover:bg-white/10"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-sm font-bold text-white">
                  {text.whatsappLabel}
                </div>
                <div className="text-xs text-slate-300">{text.whatsappHint}</div>
              </div>
            </a>

            <a
              href={site.contact.phoneHref}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-colors hover:border-fuel/60 hover:bg-white/10"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-light text-fuel-light">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-sm font-bold text-white">
                  {text.phoneLabel}
                </div>
                <div className="text-xs text-slate-300 tabular-nums">
                  {text.phoneHint}
                </div>
              </div>
            </a>

            <Link
              href="/iletisim#teklif-formu"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 rounded-lg bg-fuel-cta p-3 transition-colors hover:bg-fuel-cta-hover"
            >
              <div>
                <div className="font-heading text-sm font-bold text-white">
                  {text.quoteLabel}
                </div>
                <div className="text-xs text-white/85">{text.quoteHint}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="ops-quick-menu"
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-fuel/70 bg-navy px-4 py-3 font-heading text-xs font-bold text-white shadow-xl transition-colors hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuel sm:text-sm"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
        <MessageCircle className="h-4 w-4 text-fuel-light" aria-hidden="true" />
        <span>{text.pillLabel}</span>
      </button>
    </div>
  );
}
