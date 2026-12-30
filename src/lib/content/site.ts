import type { Locale, SiteConfig } from "@/types/content";

const baseContact = {
  fullAddress:
    "Başpınar (Organize) OSB Mah. 4. Bölge 83412 Nolu Cad. No:14, Şehitkamil / Gaziantep, Türkiye",
  phone: "+90 (342) 337 00 00",
  phoneHref: "tel:+903423370000",
  email: "info@gazinur.com.tr",
  emailHref: "mailto:info@gazinur.com.tr",
  taxOfficeAndNo: "Şehitkamil V.D. / 3890412881",
  mersisNo: "0389-0412-8810-0014",
  coordinates: "37.1482° N, 37.3195° E • Şehitkamil / Gaziantep",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=37.1482,37.3195",
};

export const siteConfigByLocale: Record<Locale, SiteConfig> = {
  tr: {
    companyName: "Gazinur Petrol Lojistik",
    legalName: "Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
    tagline: "EPDK Lisanslı • ADR Uyumlu Taşımacılık",
    description:
      "Gazinur Petrol Lojistik; akaryakıt taşımacılığı, toptan enerji tedariki, depolama ve kurumsal filo ikmal çözümlerinde Türkiye genelinde güvenilir iş ortağınızdır.",
    logoPath: "/images/gazinur_logo_white.png",
    ctaLabel: "Teklif Al",
    ctaHref: "/iletisim#teklif-formu",
    navItems: [
      { label: "Kurumsal", href: "/kurumsal" },
      { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
      { label: "Filo & Altyapı", href: "/filo-ve-altyapi" },
      { label: "Kalite & Belgeler", href: "/kalite-ve-belgeler" },
      { label: "İstasyonlarımız", href: "/istasyonlarimiz" },
      { label: "İletişim", href: "/iletisim" },
    ],
    quickMenuTitle: "Hızlı Menü",
    quickLinks: [
      { label: "Kurumsal", href: "/kurumsal" },
      { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
      { label: "Filo & Altyapı", href: "/filo-ve-altyapi" },
      { label: "Kalite & Belgeler", href: "/kalite-ve-belgeler" },
      { label: "İstasyonlarımız", href: "/istasyonlarimiz" },
    ],
    legalMenuTitle: "Yasal",
    legalLinks: [
      { label: "KVKK Aydınlatma Metni", href: "/yasal/kvkk" },
      { label: "Çerez Politikası", href: "/yasal/cerez-politikasi" },
      { label: "İSG Politikası", href: "/yasal/isg-politikasi" },
      {
        label: "Bilgi Toplumu Hizmetleri",
        href: "/yasal/bilgi-toplumu-hizmetleri",
      },
    ],
    contactMenuTitle: "İletişim",
    contactPageLinkLabel: "İletişim & Konum Sayfası",
    footerSummary:
      "Gazinur Petrol Lojistik San. ve Tic. A.Ş. — EPDK lisanslı akaryakıt tedariki ve ADR standartlarında tanker taşımacılığında kurumsal çözüm ortağınızdır.",
    contact: {
      ...baseContact,
      shortAddress: "Başpınar OSB, 4. Bölge, Şehitkamil / Gaziantep",
      workingHours: "Hafta İçi 08:30–18:00 (Sevkiyat 7/24)",
      dispatchNote: "Acil filo ve sevkiyat masası haftanın 7 günü 24 saat aktiftir.",
      highwayExit: "TAG Otoyolu Başpınar Çıkışı (2.4 km)",
    },
    copyright: "© 2026 Gazinur Petrol Lojistik. Tüm hakları saklıdır.",
    complianceNote: "EPDK Lisanslı & ADR Uyumlu Taşımacılık",
  },
  en: {
    companyName: "Gazinur Petrol Lojistik",
    legalName: "Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
    tagline: "EPDK Licensed • ADR Compliant Transport",
    description:
      "Gazinur Petrol Lojistik is your trusted corporate partner across Türkiye for fuel transport, wholesale energy supply, storage management, and commercial fleet refueling.",
    logoPath: "/images/gazinur_logo_white.png",
    ctaLabel: "Get Quote",
    ctaHref: "/iletisim#teklif-formu",
    navItems: [
      { label: "Corporate", href: "/kurumsal" },
      { label: "Services", href: "/hizmetlerimiz" },
      { label: "Fleet & Tech", href: "/filo-ve-altyapi" },
      { label: "Quality & Certs", href: "/kalite-ve-belgeler" },
      { label: "Stations", href: "/istasyonlarimiz" },
      { label: "Contact", href: "/iletisim" },
    ],
    quickMenuTitle: "Quick Menu",
    quickLinks: [
      { label: "Corporate", href: "/kurumsal" },
      { label: "Services", href: "/hizmetlerimiz" },
      { label: "Fleet & Tech", href: "/filo-ve-altyapi" },
      { label: "Quality & Certs", href: "/kalite-ve-belgeler" },
      { label: "Stations", href: "/istasyonlarimiz" },
    ],
    legalMenuTitle: "Legal",
    legalLinks: [
      { label: "KVKK Privacy Notice", href: "/yasal/kvkk" },
      { label: "Cookie Policy", href: "/yasal/cerez-politikasi" },
      { label: "HSE Policy", href: "/yasal/isg-politikasi" },
      {
        label: "Information Society Services",
        href: "/yasal/bilgi-toplumu-hizmetleri",
      },
    ],
    contactMenuTitle: "Contact",
    contactPageLinkLabel: "Contact & Location Page",
    footerSummary:
      "Gazinur Petrol Lojistik San. ve Tic. A.Ş. — Your corporate partner in EPDK-licensed fuel supply and ADR-compliant tanker logistics.",
    contact: {
      ...baseContact,
      shortAddress: "Başpınar OIZ, Zone 4, Şehitkamil / Gaziantep",
      workingHours: "Weekdays 08:30–18:00 (Dispatch 24/7)",
      dispatchNote: "Emergency fleet and dispatch desk operates 24/7.",
      highwayExit: "TAG Motorway Başpınar Exit (2.4 km)",
    },
    copyright: "© 2026 Gazinur Petrol Lojistik. All rights reserved.",
    complianceNote: "EPDK Licensed & ADR Compliant Logistics",
  },
};

export const siteConfig: SiteConfig = siteConfigByLocale.tr;

export function getSiteConfig(locale: Locale): SiteConfig {
  return siteConfigByLocale[locale];
}
