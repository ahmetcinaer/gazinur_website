import type { Locale, MetricItem, RouteCorridor, ServiceCard } from "@/types/content";

export interface HomeContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: string;
    imageAlt: string;
  };
  metrics: MetricItem[];
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ServiceCard[];
  };
  routeMapSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveLabel: string;
    schematicTabLabel: string;
    googleMapsTabLabel: string;
    openRouteLabel: string;
    avgDeliveryLabel: string;
    mainTerminalLabel: string;
    onTimeLabel: string;
    centerNodeLabel: string;
    corridors: RouteCorridor[];
  };
  safetySection: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  ctaBand: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export const homeContentByLocale: Record<Locale, HomeContent> = {
  tr: {
    hero: {
      badge: "EPDK LİSANSLI • ADR STANDARTLARINDA TAŞIMACILIK",
      title: "Enerjide Güvenilir Tedarik, Lojistikte Kesintisiz Hareket",
      subtitle:
        "Gazinur Petrol Lojistik olarak; akaryakıt taşımacılığı, toptan tedarik ve depolama süreçlerinde modern filomuz ve tam zamanlı operasyon anlayışımızla iş ortaklarımıza kesintisiz hizmet sunuyoruz.",
      primaryCta: { label: "Hızlı Teklif Al", href: "/iletisim#teklif-formu" },
      secondaryCta: { label: "Hizmetlerimizi İncele", href: "/hizmetlerimiz" },
      image: "/images/hero-tanker.png",
      imageAlt: "Gazinur Petrol Lojistik akaryakıt tanker filosu otoyolda",
    },
    metrics: [
      { id: "experience", value: "15+ Yıllık", label: "Sektör ve Operasyon Deneyimi", icon: "history" },
      { id: "fleet", value: "40+ Araçlık", label: "ADR Belgeli Modern Tanker Filosu", icon: "truck" },
      { id: "coverage", value: "81 İl", label: "Zamanında ve İzlenebilir Teslimat Ağı", icon: "map" },
      { id: "tracking", value: "7/24", label: "Canlı Araç Takip ve Operasyon Desteği", icon: "radar" },
    ],
    servicesSection: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Operasyon Alanlarımız",
      subtitle:
        "Enerji taşımacılığı ve toptan akaryakıt tedarikinde uçtan uca planlı, izlenebilir ve mevzuata tam uyumlu çözümler sunuyoruz.",
      cards: [
        {
          id: "tanker-lojistik",
          title: "Akaryakıt & Tanker Lojistiği",
          description:
            "ADR standartlarına tam uyumlu araçlarımızla rafineri ve terminallerden istasyonlara güvenli nakliye.",
          href: "/hizmetlerimiz#tasimacilik",
          ctaLabel: "Detayları İncele",
          icon: "droplet",
        },
        {
          id: "toptan-tedarik",
          title: "Toptan Akaryakıt Tedariki",
          description:
            "Endüstriyel tesisler, şantiyeler, lojistik filoları ve kurumsal işletmeler için kesintisiz tedarik çözümleri.",
          href: "/hizmetlerimiz#tedarik",
          ctaLabel: "Detayları İncele",
          icon: "fuel",
        },
        {
          id: "depolama-dagitim",
          title: "Depolama & Dağıtım Yönetimi",
          description:
            "Yüksek güvenlikli dolum/boşaltım prosedürleri ve rota optimizasyonu ile entegre lojistik planlama.",
          href: "/hizmetlerimiz#depolama",
          ctaLabel: "Detayları İncele",
          icon: "warehouse",
        },
      ],
    },
    routeMapSection: {
      eyebrow: "TÜRKİYE KAPSAMA AĞI",
      title: "81 İle Uzanan Lojistik Koridorları",
      subtitle:
        "Gaziantep Başpınar OSB merkezimizden Mersin, Dörtyol ve İzmit rafineri/terminallerine bağlanan ana taşıma hatlarımızı seçerek rota detaylarını inceleyin.",
      liveLabel: "CANLI ROTA HARİTASI",
      schematicTabLabel: "Koridor Şeması",
      googleMapsTabLabel: "Google Maps",
      openRouteLabel: "Google Maps'te Rotayı Aç",
      avgDeliveryLabel: "Ortalama Teslim",
      mainTerminalLabel: "Ana Terminal",
      onTimeLabel: "Zamanında Teslim",
      centerNodeLabel: "Gaziantep (Merkez)",
      corridors: [
        {
          id: "guney",
          title: "Akdeniz – Güneydoğu Hattı",
          summary: "Mersin / Dörtyol → Gaziantep → Şanlıurfa",
          vehicleCount: "18 Araç",
          dailyTripsBadge: "Günlük 24+ Sefer",
          deliveryTime: "4 – 6 Saat",
          mainTerminal: "Mersin / Dörtyol",
          onTimeRate: "%99.4",
          svgPath: "M365,220 L460,210 L535,205 L625,200",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Mersin,Turkey&waypoints=Gaziantep,Turkey&destination=Sanliurfa,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Gaziantep, Turkey",
        },
        {
          id: "icanadolu",
          title: "İç Anadolu Sanayi Koridoru",
          summary: "Gaziantep → Adana → Konya → Ankara",
          vehicleCount: "14 Araç",
          dailyTripsBadge: "Günlük 16+ Sefer",
          deliveryTime: "6 – 9 Saat",
          mainTerminal: "Kırıkkale / Mersin",
          onTimeRate: "%99.4",
          svgPath: "M535,205 L430,190 L290,155",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Gaziantep,Turkey&waypoints=Adana,Turkey|Konya,Turkey&destination=Ankara,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Konya, Turkey",
        },
        {
          id: "marmara",
          title: "Marmara – Ege Transit Ağı",
          summary: "İzmit / Aliağa → Bursa → Eskişehir",
          vehicleCount: "10 Araç",
          dailyTripsBadge: "Günlük 12+ Sefer",
          deliveryTime: "8 – 12 Saat",
          mainTerminal: "İzmit / Aliağa",
          onTimeRate: "%99.4",
          svgPath: "M165,115 L220,145 L290,155",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Izmit,Turkey&waypoints=Bursa,Turkey&destination=Eskisehir,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Bursa, Turkey",
        },
      ],
    },
    safetySection: {
      eyebrow: "KALİTE & GÜVENLİK",
      title: "Sıfır Hata İlkesiyle İSG ve Kalite Yönetimi",
      description:
        "Tüm tanker filomuz düzenli teknik muayenelerden geçer; sürücülerimiz periyodik ADR ve defansif sürüş eğitimleriyle yetkilendirilir. Her sevkiyat, yüklemeden teslimata kadar gerçek zamanlı güvenlik denetimi altındadır.",
      bullets: [
        "Canlı GPS ve ısı/doluluk izleme altyapısı",
        "EPDK, ISO ve ADR mevzuatlarına tam uyum",
        "Çevre koruma ve acil durum müdahale protokolleri",
      ],
      ctaLabel: "Belgelerimizi Görüntüle",
      ctaHref: "/kalite-ve-belgeler",
      image: "/images/terminal-inspection.png",
      imageAlt: "Modern akaryakıt terminali ve ADR belgeli tanker denetimi",
    },
    ctaBand: {
      title: "Kurumsal Tedarik veya Filo Taşıma Talebiniz mi Var?",
      subtitle:
        "İhtiyacınıza özel rota ve fiyatlandırma çalışması için operasyon ekibimiz aynı gün dönüş sağlar.",
      ctaLabel: "Teklif Formuna Git",
      ctaHref: "/iletisim#teklif-formu",
    },
  },
  en: {
    hero: {
      badge: "EPDK LICENSED • ADR COMPLIANT TRANSPORT",
      title: "Reliable Energy Supply, Uninterrupted Logistics",
      subtitle:
        "At Gazinur Petrol Lojistik, we deliver uninterrupted fuel transport, wholesale supply, and storage management powered by a modern fleet and 24/7 dispatch operations.",
      primaryCta: { label: "Get Fast Quote", href: "/iletisim#teklif-formu" },
      secondaryCta: { label: "Explore Services", href: "/hizmetlerimiz" },
      image: "/images/hero-tanker.png",
      imageAlt: "Gazinur Petrol Lojistik fuel tanker fleet on highway",
    },
    metrics: [
      { id: "experience", value: "15+ Years", label: "Industry & Operations Experience", icon: "history" },
      { id: "fleet", value: "40+ Tankers", label: "ADR-Certified Modern Fleet", icon: "truck" },
      { id: "coverage", value: "81 Cities", label: "Traceable Nationwide Delivery Network", icon: "map" },
      { id: "tracking", value: "24/7", label: "Live GPS Tracking & Dispatch Support", icon: "radar" },
    ],
    servicesSection: {
      eyebrow: "OUR SERVICES",
      title: "Core Operation Areas",
      subtitle:
        "End-to-end planned, traceable, and fully compliant energy transport and wholesale fuel supply solutions.",
      cards: [
        {
          id: "tanker-lojistik",
          title: "Fuel & Tanker Logistics",
          description:
            "Secure sealed transport from refineries and terminals to stations with ADR-compliant tankers.",
          href: "/hizmetlerimiz#tasimacilik",
          ctaLabel: "View Details",
          icon: "droplet",
        },
        {
          id: "toptan-tedarik",
          title: "Wholesale Fuel Supply",
          description:
            "Uninterrupted fuel supply solutions for industrial plants, construction sites, and corporate fleets.",
          href: "/hizmetlerimiz#tedarik",
          ctaLabel: "View Details",
          icon: "fuel",
        },
        {
          id: "depolama-dagitim",
          title: "Storage & Distribution",
          description:
            "Integrated logistics planning with high-safety loading procedures and route optimization.",
          href: "/hizmetlerimiz#depolama",
          ctaLabel: "View Details",
          icon: "warehouse",
        },
      ],
    },
    routeMapSection: {
      eyebrow: "TÜRKİYE COVERAGE NETWORK",
      title: "Logistics Corridors Across 81 Provinces",
      subtitle:
        "Select our primary hauling corridors linking our Gaziantep Başpınar OIZ hub with Mersin, Dörtyol, and İzmit terminals to inspect route specs.",
      liveLabel: "LIVE ROUTE MAP",
      schematicTabLabel: "Corridor Schematic",
      googleMapsTabLabel: "Google Maps",
      openRouteLabel: "Open Route in Google Maps",
      avgDeliveryLabel: "Avg. Delivery",
      mainTerminalLabel: "Primary Terminal",
      onTimeLabel: "On-Time Rate",
      centerNodeLabel: "Gaziantep (HQ)",
      corridors: [
        {
          id: "guney",
          title: "Mediterranean – Southeast Line",
          summary: "Mersin / Dörtyol → Gaziantep → Şanlıurfa",
          vehicleCount: "18 Units",
          dailyTripsBadge: "24+ Daily Trips",
          deliveryTime: "4 – 6 Hours",
          mainTerminal: "Mersin / Dörtyol",
          onTimeRate: "99.4%",
          svgPath: "M365,220 L460,210 L535,205 L625,200",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Mersin,Turkey&waypoints=Gaziantep,Turkey&destination=Sanliurfa,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Gaziantep, Turkey",
        },
        {
          id: "icanadolu",
          title: "Central Anatolia Industrial Corridor",
          summary: "Gaziantep → Adana → Konya → Ankara",
          vehicleCount: "14 Units",
          dailyTripsBadge: "16+ Daily Trips",
          deliveryTime: "6 – 9 Hours",
          mainTerminal: "Kırıkkale / Mersin",
          onTimeRate: "99.4%",
          svgPath: "M535,205 L430,190 L290,155",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Gaziantep,Turkey&waypoints=Adana,Turkey|Konya,Turkey&destination=Ankara,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Konya, Turkey",
        },
        {
          id: "marmara",
          title: "Marmara – Aegean Transit Network",
          summary: "İzmit / Aliağa → Bursa → Eskişehir",
          vehicleCount: "10 Units",
          dailyTripsBadge: "12+ Daily Trips",
          deliveryTime: "8 – 12 Hours",
          mainTerminal: "İzmit / Aliağa",
          onTimeRate: "99.4%",
          svgPath: "M165,115 L220,145 L290,155",
          googleMapsDirUrl: "https://www.google.com/maps/dir/?api=1&origin=Izmit,Turkey&waypoints=Bursa,Turkey&destination=Eskisehir,Turkey&travelmode=driving",
          googleMapsEmbedQuery: "Bursa, Turkey",
        },
      ],
    },
    safetySection: {
      eyebrow: "QUALITY & SAFETY",
      title: "Zero-Defect HSE & Quality Management",
      description:
        "Every tanker undergoes scheduled technical inspections; drivers hold certified ADR and defensive driving training. Each dispatch is monitored under real-time safety protocols from loading to delivery.",
      bullets: [
        "Live GPS, temperature & compartment telemetry",
        "Full compliance with EPDK, ISO, and ADR standards",
        "Environmental protection & emergency response protocols",
      ],
      ctaLabel: "View Certificates",
      ctaHref: "/kalite-ve-belgeler",
      image: "/images/terminal-inspection.png",
      imageAlt: "Modern fuel terminal and ADR tanker inspection",
    },
    ctaBand: {
      title: "Need Corporate Fuel Supply or Fleet Transport?",
      subtitle:
        "Our operations team responds the same business day with tailored route planning and pricing.",
      ctaLabel: "Go to Quote Form",
      ctaHref: "/iletisim#teklif-formu",
    },
  },
};

export const homeContent: HomeContent = homeContentByLocale.tr;

export function getHomeContent(locale: Locale): HomeContent {
  return homeContentByLocale[locale];
}
