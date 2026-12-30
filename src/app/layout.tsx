import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingOpsWidget } from "@/components/shared/FloatingOpsWidget";
import { siteConfig } from "@/lib/content/site";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.companyName} — Akaryakıt Taşımacılığı & Toptan Tedarik`,
    template: `%s — ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={ibmPlexSans.variable}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-surface font-sans text-ink antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <FloatingOpsWidget />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
