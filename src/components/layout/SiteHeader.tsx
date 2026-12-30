"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { getSiteConfig } from "@/lib/content/site";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const site = getSiteConfig(locale);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="Gazinur Petrol Lojistik"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={site.logoPath}
            alt="gazi nur"
            className="h-6 w-auto sm:h-8"
          />
        </Link>

        <nav
          aria-label={locale === "en" ? "Main menu" : "Ana menü"}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {site.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "whitespace-nowrap border-b-2 border-fuel pb-1 font-heading text-[13px] font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:text-sm"
                    : "whitespace-nowrap border-b-2 border-transparent pb-1 font-heading text-[13px] font-semibold text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:text-sm"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* TR / EN Language Switcher */}
          <div
            role="group"
            aria-label={locale === "en" ? "Language selector" : "Dil seçimi"}
            className="inline-flex items-center rounded-md border border-white/20 bg-white/5 p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => setLocale("tr")}
              aria-pressed={locale === "tr"}
              className={
                locale === "tr"
                  ? "cursor-pointer rounded bg-white px-2 py-1 text-[#0B1B3D] transition-colors"
                  : "cursor-pointer rounded px-2 py-1 text-white/80 transition-colors hover:text-white"
              }
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={
                locale === "en"
                  ? "cursor-pointer rounded bg-white px-2 py-1 text-[#0B1B3D] transition-colors"
                  : "cursor-pointer rounded px-2 py-1 text-white/80 transition-colors hover:text-white"
              }
            >
              EN
            </button>
          </div>

          {/* Dark Mode Icon Toggle next to TR/EN */}
          <button
            type="button"
            onClick={toggleTheme}
            data-theme-toggle="true"
            aria-label={
              locale === "en"
                ? theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : theme === "dark"
                  ? "Açık moda geç"
                  : "Koyu moda geç"
            }
            title={
              locale === "en"
                ? theme === "dark"
                  ? "Light Mode"
                  : "Dark Mode"
                : theme === "dark"
                  ? "Açık Mod"
                  : "Koyu Mod"
            }
            aria-pressed={theme === "dark"}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/5 text-white/90 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-fuel-light" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href={site.ctaHref}
            className="hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-fuel-cta px-4 py-2.5 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex xl:px-5"
          >
            <span>{site.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={
              locale === "en"
                ? menuOpen
                  ? "Close menu"
                  : "Open menu"
                : menuOpen
                  ? "Menüyü kapat"
                  : "Menüyü aç"
            }
            aria-expanded={menuOpen}
            aria-controls="mobil-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 top-20 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-carbon/70"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobil-menu"
            aria-label={locale === "en" ? "Mobile menu" : "Mobil menü"}
            className="relative z-10 max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-white/10 bg-navy px-4 py-5 shadow-xl sm:px-6"
          >
            <ul className="flex flex-col gap-1">
              {site.navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={
                        active
                          ? "flex items-center rounded-r-lg border-l-4 border-fuel bg-navy-light px-4 py-3 font-heading text-base font-bold text-white"
                          : "flex items-center rounded-r-lg border-l-4 border-transparent px-4 py-3 font-heading text-base font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 border-t border-white/10 pt-5">
              <Link
                href={site.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-fuel-cta px-5 py-3.5 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover"
              >
                <span>{site.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
