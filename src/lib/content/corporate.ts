import type {
  ChairmanMessage,
  LeadershipMember,
  Locale,
  MilestoneItem,
  PrincipleItem,
} from "@/types/content";

export interface CorporateContent {
  banner: { eyebrow: string; title: string; subtitle: string; image: string; imageAlt: string };
  profile: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    highlights: { label: string; value: string }[];
  };
  milestonesTitle: string;
  milestones: MilestoneItem[];
  missionVision: {
    mission: { eyebrow: string; title: string; description: string };
    vision: { eyebrow: string; title: string; description: string };
  };
  chairmanMessage: ChairmanMessage;
  leadershipSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    members: LeadershipMember[];
  };
  principlesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PrincipleItem[];
  };
}

export const corporateContentByLocale: Record<Locale, CorporateContent> = {
  tr: {
    banner: {
      eyebrow: "KURUMSAL • HAKKIMIZDA & YÖNETİM",
      title: "Enerji Lojistiğinde Kurumsal Güven ve Süreklilik",
      subtitle:
        "2011 yılından bu yana Gaziantep Başpınar OSB merkezimizden sanayi kuruluşlarına, şantiyelere ve akaryakıt istasyonlarına mevzuata tam uyumlu taşımacılık ve tedarik hizmeti sunuyoruz.",
      image: "/images/banner-kurumsal.jpg",
      imageAlt: "Gazinur Petrol Lojistik Başpınar OSB kurumsal yönetim merkezi",
    },
    profile: {
      eyebrow: "ŞİRKET PROFİLİ",
      title: "Güçlü Altyapı, Disiplinli Saha Operasyonu",
      paragraphs: [
        "Gazinur Petrol Lojistik San. ve Tic. A.Ş., akaryakıt taşımacılığı ve toptan enerji tedarikinde sürdürülebilir hizmet kalitesini esas alan bir lojistik ve enerji şirketidir. Modern ADR belgeli özmal tanker filomuz, uzman sürücü kadromuz ve 7/24 çalışan sevkiyat kontrol merkezimizle Türkiye'nin 81 iline kesintisiz enerji akışı sağlıyoruz.",
        "Rafineri ve kıyı terminallerinden son kullanıcı sahasına kadar uzanan tüm süreçlerde; elektronik mühürleme, 15°C sıcaklık telafili kalibreli ölçüm ve canlı telemetri altyapımızla şeffaf, denetlenebilir ve sıfır hata odaklı operasyon yürütüyoruz.",
      ],
      image: "/images/station-baspinar.png",
      imageAlt: "Gazinur Petrol Lojistik Başpınar OSB istasyon ve operasyon noktası",
      highlights: [
        { label: "MERKEZ OPERASYON", value: "Başpınar OSB / Gaziantep" },
        { label: "YETKİ & STANDART", value: "EPDK & ADR Sınıf 3" },
      ],
    },
    milestonesTitle: "TARİHÇE & KİLOMETRE TAŞLARI (2011 – 2026)",
    milestones: [
      {
        year: "2011",
        title: "Kuruluş & İlk Özmal Tanker Filosu",
        description:
          "Gaziantep merkezli olarak ilk ADR uyumlu tankerlerimizle Güneydoğu Anadolu bölgesinde akaryakıt nakliyesine başladık.",
      },
      {
        year: "2017",
        title: "Başpınar OSB Operasyon Merkezi",
        description:
          "7/24 canlı GPS takip, dijital sevkiyat masası ve sanayi müşterilerine özel toptan tedarik altyapımızı devreye aldık.",
      },
      {
        year: "2026",
        title: "40+ Araçlık Ulusal Dağıtım Ağı",
        description:
          "42 araçlık modern Euro 6 filomuz, 6 stratejik istasyonumuz ve 81 ile uzanan lojistik koridorlarımızla hizmet veriyoruz.",
      },
    ],
    missionVision: {
      mission: {
        eyebrow: "MİSYONUMUZ",
        title: "Güvenli ve Kesintisiz Enerji Hareketi",
        description:
          "Sanayi tesisleri, inşaat şantiyeleri, lojistik filoları ve akaryakıt istasyonlarının enerji ihtiyacını; uluslararası güvenlik standartlarında, tam ölçüm doğruluğuyla ve zamanında teslimat taahhüdüyle karşılamak.",
      },
      vision: {
        eyebrow: "VİZYONUMUZ",
        title: "Türkiye'nin Referans Enerji Lojistiği Markası",
        description:
          "Dijital telemetri yatırımlarımız, çevre dostu modern filomuz ve şeffaf kurumsal yönetim yapımızla Türkiye enerji taşımacılığı ve toptan tedarik sektöründe öncü ve en güvenilir çözüm ortağı olmak.",
      },
    },
    chairmanMessage: {
      eyebrow: "BAŞKANIN MESAJI",
      title: "Her Sevkiyatta Emniyet, Şeffaflık ve Süreklilik Sözü",
      quote:
        "Enerji lojistiğinde güven, yalnızca güçlü bir tanker filosuyla değil; mevzuata tam uyum, ölçüm doğruluğu ve söz verilen saatte teslimat disipliniyle kazanılır. Gaziantep Başpınar OSB merkezimizden 81 ile uzanan her operasyonda, iş ortaklarımızın üretim ve hareket sürekliliğini kendi sorumluluğumuz olarak görüyoruz.",
      authorName: "Yönetim Kurulu Başkanlığı",
      authorRole: "Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
      note: "Yönetici isim ve portre bilgileri Faz 2 Yönetim Paneli üzerinden güncellenebilir.",
    },
    leadershipSection: {
      eyebrow: "KURUMSAL YÖNETİM",
      title: "Yönetim Kadrosu",
      subtitle:
        "Stratejik karar alma süreçlerinden saha güvenliğine kadar tüm operasyonlarımız, sektör deneyimli yönetim yapımız tarafından yönetilmektedir.",
      members: [
        {
          id: "chairman",
          initials: "YKB",
          name: "Yönetim Kurulu Başkanı",
          role: "Stratejik Yönetim & Yatırım",
          department: "Yönetim Kurulu",
          bio: "Uzun vadeli büyüme stratejileri, terminal iş birlikleri, filo yenileme yatırımları ve kurumsal yönetişim ilkelerinin uygulanmasına liderlik eder.",
          focusAreas: ["Stratejik Yatırım", "Kurumsal Temsil", "Yönetişim"],
        },
        {
          id: "gm",
          initials: "GM",
          name: "Genel Müdür",
          role: "İcra & Ticari Operasyonlar",
          department: "Üst Yönetim",
          bio: "Toptan akaryakıt tedariki, kurumsal filo kart anlaşmaları, sözleşmeli müşteri ilişkileri ve tüm bölgesel istasyon ağının ticari yönetiminden sorumludur.",
          focusAreas: ["Toptan Tedarik", "Filo Kart / TTS", "Kurumsal Satış"],
        },
        {
          id: "fleet-director",
          initials: "FO",
          name: "Filo & Sevkiyat Operasyon Direktörü",
          role: "Tanker Lojistiği & Planlama",
          department: "Operasyon Merkezi",
          bio: "42 araçlık özmal ADR tanker filosunun rota optimizasyonu, zamanında teslimat performansı ve 7/24 canlı telemetri sevkiyat masasını yönetir.",
          focusAreas: ["ADR Tanker Filosu", "Rota Optimizasyonu", "7/24 Telemetri"],
        },
        {
          id: "hse-manager",
          initials: "İK",
          name: "İSG, ADR & Kalite Yönetim Müdürü",
          role: "Güvenlik, Mevzuat & Denetim",
          department: "Kalite & İSG",
          bio: "EPDK lisans uyumu, ISO 9001/14001/45001 sistemleri, yıllık tanker muayeneleri ve SRC-5 sürücü yetkinlik denetimlerini sıfır kaza hedefiyle yürütür.",
          focusAreas: ["EPDK & ADR", "ISO Sistemleri", "SRC-5 Denetim"],
        },
      ],
    },
    principlesSection: {
      eyebrow: "DEĞERLERİMİZ",
      title: "4 Operasyonel İlke",
      subtitle:
        "Her sevkiyatta, sözleşmeli tedarikte ve saha operasyonunda tavizsiz uyguladığımız temel kurumsal ilkelerimiz.",
      items: [
        {
          id: "mevzuat",
          title: "Tam Mevzuat Uyumu",
          description:
            "EPDK lisans koşulları, ADR Sınıf 3 kuralları ve ulusal marker standartlarına %100 bağlı kalarak hareket ederiz.",
          icon: "shield-check",
        },
        {
          id: "olcum",
          title: "Şeffaf Ölçüm",
          description:
            "15°C sıcaklık telafili ve kalibrasyonu düzenli yapılan sayaçlarla net litre ve menşei güvencesi sunarız.",
          icon: "scale",
        },
        {
          id: "izlenebilirlik",
          title: "7/24 İzlenebilirlik",
          description:
            "Elektronik mühür, kapak sensörü ve canlı GPS telemetrisiyle her yükü dolumdan boşaltmaya kadar izleriz.",
          icon: "eye",
        },
        {
          id: "isg",
          title: "İSG Önceliği",
          description:
            "Sıfır kaza hedefiyle tüm sürücülerimizi SRC-5, defansif sürüş ve saha acil müdahale eğitimleriyle yetkilendiririz.",
          icon: "hard-hat",
        },
      ],
    },
  },
  en: {
    banner: {
      eyebrow: "CORPORATE • ABOUT & GOVERNANCE",
      title: "Corporate Trust & Continuity in Energy Logistics",
      subtitle:
        "Since 2011, we have served industrial plants, construction sites, and fuel stations from our Gaziantep Başpınar OIZ headquarters with fully compliant transport and supply.",
      image: "/images/banner-kurumsal.jpg",
      imageAlt: "Gazinur Petrol Lojistik Başpınar OIZ corporate headquarters",
    },
    profile: {
      eyebrow: "COMPANY PROFILE",
      title: "Strong Infrastructure, Disciplined Field Execution",
      paragraphs: [
        "Gazinur Petrol Lojistik San. ve Tic. A.Ş. is a fuel logistics and wholesale energy company committed to sustainable operational excellence. With our ADR-certified fleet, skilled drivers, and 24/7 dispatch center, we keep energy moving across all 81 provinces of Türkiye.",
        "From refineries and coastal terminals to customer sites, every delivery runs on electronic seals, 15°C temperature-compensated metering, and real-time telemetry for transparent, auditable zero-defect operations.",
      ],
      image: "/images/station-baspinar.png",
      imageAlt: "Gazinur Petrol Lojistik Başpınar OIZ station and operations hub",
      highlights: [
        { label: "HEADQUARTERS", value: "Başpınar OIZ / Gaziantep" },
        { label: "LICENSE & STANDARD", value: "EPDK & ADR Class 3" },
      ],
    },
    milestonesTitle: "HISTORY & MILESTONES (2011 – 2026)",
    milestones: [
      {
        year: "2011",
        title: "Foundation & First Owned Tanker Fleet",
        description:
          "Launched regional fuel hauling across Southeast Anatolia from Gaziantep with our first ADR-compliant tankers.",
      },
      {
        year: "2017",
        title: "Başpınar OIZ Operations Center",
        description:
          "Deployed 24/7 live GPS telemetry, a digital dispatch desk, and dedicated wholesale industrial supply.",
      },
      {
        year: "2026",
        title: "40+ Tanker Nationwide Network",
        description:
          "Operating 42 modern Euro 6 tankers, 6 strategic stations, and national corridors serving all 81 provinces.",
      },
    ],
    missionVision: {
      mission: {
        eyebrow: "OUR MISSION",
        title: "Safe & Uninterrupted Energy Flow",
        description:
          "Meeting the fuel needs of industrial zones, job sites, fleets, and stations under international safety standards, verified net-liter accuracy, and on-time delivery commitments.",
      },
      vision: {
        eyebrow: "OUR VISION",
        title: "Türkiye's Benchmark Energy Logistics Brand",
        description:
          "Leading the fuel transport and wholesale supply sector through digital telemetry investment, a clean Euro 6 fleet, and transparent corporate governance.",
      },
    },
    chairmanMessage: {
      eyebrow: "CHAIRMAN'S MESSAGE",
      title: "Safety, Transparency & Continuity on Every Dispatch",
      quote:
        "In energy logistics, trust is earned not only through a modern tanker fleet, but through strict regulatory compliance, verified metering accuracy, and punctual delivery. Across every haul from Gaziantep Başpınar OIZ to all 81 provinces, we treat our partners' operational continuity as our own responsibility.",
      authorName: "Office of the Board Chairman",
      authorRole: "Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
      note: "Executive names and portraits can be updated anytime via the Phase 2 Admin Panel.",
    },
    leadershipSection: {
      eyebrow: "CORPORATE GOVERNANCE",
      title: "Executive Leadership",
      subtitle:
        "From strategic investment to field safety, every operation is guided by our experienced corporate management structure.",
      members: [
        {
          id: "chairman",
          initials: "CB",
          name: "Chairman of the Board",
          role: "Strategy & Investment",
          department: "Board of Directors",
          bio: "Leads long-term growth strategy, terminal partnerships, fleet modernization investments, and corporate governance oversight.",
          focusAreas: ["Strategic Growth", "Governance", "Partnerships"],
        },
        {
          id: "gm",
          initials: "GM",
          name: "General Manager",
          role: "Executive & Commercial Ops",
          department: "Executive Office",
          bio: "Oversees wholesale fuel supply, corporate Fleet Card agreements, key accounts, and commercial management across the station network.",
          focusAreas: ["Wholesale Supply", "Fleet Card / TTS", "Key Accounts"],
        },
        {
          id: "fleet-director",
          initials: "FD",
          name: "Fleet & Dispatch Operations Director",
          role: "Tanker Logistics & Planning",
          department: "Operations Center",
          bio: "Directs route optimization, on-time delivery performance, and the 24/7 live telemetry dispatch desk for all 42 ADR tankers.",
          focusAreas: ["ADR Fleet", "Route Planning", "24/7 Telemetry"],
        },
        {
          id: "hse-manager",
          initials: "HQ",
          name: "HSE, ADR & Quality Manager",
          role: "Safety, Compliance & Audit",
          department: "Quality & HSE",
          bio: "Enforces EPDK licensing, ISO 9001/14001/45001 management systems, annual tank inspections, and SRC-5 driver competency audits.",
          focusAreas: ["EPDK & ADR", "ISO Standards", "SRC-5 Audits"],
        },
      ],
    },
    principlesSection: {
      eyebrow: "OUR VALUES",
      title: "4 Operational Principles",
      subtitle:
        "Core standards we uphold without compromise on every haul, contract supply, and field operation.",
      items: [
        {
          id: "mevzuat",
          title: "Full Compliance",
          description:
            "100% adherence to EPDK licensing terms, ADR Class 3 safety rules, and national marker standards.",
          icon: "shield-check",
        },
        {
          id: "olcum",
          title: "Transparent Metering",
          description:
            "Verified net-liter delivery and origin assurance via calibrated 15°C temperature-compensated meters.",
          icon: "scale",
        },
        {
          id: "izlenebilirlik",
          title: "24/7 Traceability",
          description:
            "End-to-end monitoring with electronic seals, hatch sensors, and live GPS telemetry.",
          icon: "eye",
        },
        {
          id: "isg",
          title: "HSE First",
          description:
            "Zero-incident commitment backed by SRC-5, defensive driving, and emergency response training.",
          icon: "hard-hat",
        },
      ],
    },
  },
};

export const corporateContent: CorporateContent = corporateContentByLocale.tr;

export function getCorporateContent(locale: Locale): CorporateContent {
  return corporateContentByLocale[locale];
}
