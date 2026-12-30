import type { Locale, ServiceDetail, WorkflowStep } from "@/types/content";

export interface ServicesContent {
  banner: {
    breadcrumbs: { label: string; href?: string }[];
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  items: ServiceDetail[];
  workflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
  };
  ctaBand: { title: string; subtitle: string; ctaLabel: string; ctaHref: string };
}

export const servicesContentByLocale: Record<Locale, ServicesContent> = {
  tr: {
    banner: {
      breadcrumbs: [{ label: "Ana Sayfa", href: "/" }, { label: "Hizmetlerimiz" }],
      title: "Rafineriden Sahaya Kesintisiz Akaryakıt ve Lojistik Çözümleri",
      subtitle:
        "ADR standartlarında tanker taşımacılığından toptan akaryakıt tedarikine ve depolama yönetimine kadar tüm süreçleri tek merkezden yönetiyoruz.",
      image: "/images/banner-hizmetlerimiz.jpg",
      imageAlt: "Gazinur akaryakıt dolum terminali ve tanker lojistiği",
    },
    items: [
      {
        id: "tasimacilik",
        code: "01",
        category: "TAŞIMACILIK",
        badges: ["ADR SINIF 3", "28–42 m³"],
        title: "Akaryakıt & Tanker Lojistiği",
        description:
          "EPDK lisanslı ve ADR Sınıf 3 belgeli özmal tanker filomuzla rafineri ve dolum terminallerinden akaryakıt istasyonlarına, şantiyelere ve sanayi tesislerine mühürlü nakliye gerçekleştiriyoruz.",
        bullets: [
          "28–42 m³ çok bölmeli tankerler",
          "Alttan dolum ve buhar geri dönüşüm",
          "7/24 GPS ve kapak sensörü takibi",
          "SRC-5 belgeli uzman sürücü kadrosu",
        ],
        image: "/images/hero-tanker.png",
        imageAlt: "Gazinur ADR tanker taşımacılığı",
        reverse: false,
      },
      {
        id: "tedarik",
        code: "02",
        category: "TEDARİK",
        badges: ["KURUMSAL TEDARİK", "ANALİZ SERTİFİKALI"],
        title: "Toptan Akaryakıt Tedariki",
        description:
          "İnşaat şantiyeleri, maden sahaları, lojistik filoları ve üretim tesisleri için analiz sertifikalı motorin, benzin ve endüstriyel yakıtları rekabetçi koşullarla doğrudan sahanıza ulaştırıyoruz.",
        bullets: [
          "Kalibreli sayaç ile net litre teslimatı",
          "Esnek sözleşmeli ve spot tedarik",
          "Aynı gün fiyatlandırma ve planlama",
          "Laboratuvar analiz ve menşei güvencesi",
        ],
        image: "/images/terminal-inspection.png",
        imageAlt: "Gazinur toptan akaryakıt dolum terminali",
        reverse: true,
      },
      {
        id: "depolama",
        code: "03",
        category: "DEPOLAMA & DAĞITIM",
        badges: ["STOK YÖNETİMİ", "15°C TELAFİLİ"],
        title: "Depolama & Dağıtım Yönetimi",
        description:
          "Yüksek güvenlikli dolum ve boşaltım protokollerimiz, saha tankı stok takibimiz ve rota optimizasyonumuzla iş ortaklarımızın kesintisiz yakıt sürekliliğini güvence altına alıyoruz.",
        bullets: [
          "Stok seviyesi ve ikmal takvimi yönetimi",
          "15°C sıcaklık ve hacim telafisi",
          "Bölgesel terminal entegrasyonu",
          "Acil durum yedek sevkiyat planı",
        ],
        image: "/images/station-baspinar.png",
        imageAlt: "Gazinur depolama ve dağıtım ağı",
        reverse: false,
      },
    ],
    workflow: {
      eyebrow: "OPERASYON AKIŞI",
      title: "4 Adımda Güvenli Sevkiyat Süreci",
      subtitle:
        "Her sevkiyat talebi, dijital takip ve kalite kontrol adımlarından geçerek kayıt altına alınır.",
      steps: [
        { step: "01", title: "Talep & Rota Planı", description: "Hacim, ürün tipi ve teslimat noktasına göre en uygun tanker sınıfı atanır." },
        { step: "02", title: "Mühürlü Dolum", description: "Rafineri veya terminal çıkışında bölmeler elektronik mühürle kapatılır." },
        { step: "03", title: "Canlı Telemetri", description: "Güzergah, hız ve kapak sensörleri 7/24 merkezimizden izlenir." },
        { step: "04", title: "Sayaçlı Teslimat", description: "Sahada kalibreli sayaç ve dijital irsaliye eşliğinde boşaltım yapılır." },
      ],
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
    banner: {
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Services" }],
      title: "Uninterrupted Fuel & Logistics From Refinery to Site",
      subtitle:
        "We manage every stage—from ADR-compliant tanker transport to wholesale fuel supply and storage operations—from a single command center.",
      image: "/images/banner-hizmetlerimiz.jpg",
      imageAlt: "Gazinur fuel loading terminal and tanker logistics",
    },
    items: [
      {
        id: "tasimacilik",
        code: "01",
        category: "TRANSPORT",
        badges: ["ADR CLASS 3", "28–42 m³"],
        title: "Fuel & Tanker Logistics",
        description:
          "Sealed hauling from refineries and loading terminals to stations, job sites, and industrial facilities via our EPDK-licensed, ADR Class 3 fleet.",
        bullets: [
          "28–42 m³ multi-compartment tankers",
          "Bottom loading & vapor recovery",
          "24/7 GPS & hatch sensor tracking",
          "SRC-5 certified driver team",
        ],
        image: "/images/hero-tanker.png",
        imageAlt: "Gazinur ADR tanker transport",
        reverse: false,
      },
      {
        id: "tedarik",
        code: "02",
        category: "SUPPLY",
        badges: ["CORPORATE SUPPLY", "LAB CERTIFIED"],
        title: "Wholesale Fuel Supply",
        description:
          "Lab-certified diesel, gasoline, and industrial fuels delivered directly to construction sites, mines, fleets, and factories under competitive terms.",
        bullets: [
          "Net-liter delivery via calibrated meters",
          "Flexible contract & spot supply",
          "Same-day pricing & dispatch planning",
          "Lab analysis & origin assurance",
        ],
        image: "/images/terminal-inspection.png",
        imageAlt: "Gazinur wholesale fuel loading terminal",
        reverse: true,
      },
      {
        id: "depolama",
        code: "03",
        category: "STORAGE & DISTRIBUTION",
        badges: ["INVENTORY CONTROL", "15°C COMPENSATED"],
        title: "Storage & Distribution",
        description:
          "Safeguarding continuous fuel availability with strict loading protocols, on-site tank inventory monitoring, and route optimization.",
        bullets: [
          "Stock-level & replenishment scheduling",
          "15°C temperature & volume compensation",
          "Regional terminal integration",
          "Emergency backup dispatch plan",
        ],
        image: "/images/station-baspinar.png",
        imageAlt: "Gazinur storage and distribution network",
        reverse: false,
      },
    ],
    workflow: {
      eyebrow: "OPERATIONS FLOW",
      title: "4-Step Safe Dispatch Process",
      subtitle:
        "Every dispatch request passes through digital tracking and quality assurance checkpoints.",
      steps: [
        { step: "01", title: "Request & Route Plan", description: "Optimal tanker class is assigned by volume, product, and destination." },
        { step: "02", title: "Sealed Loading", description: "Compartments are closed with electronic seals at terminal exit." },
        { step: "03", title: "Live Telemetry", description: "Corridor, speed, and hatch sensors are tracked 24/7 from HQ." },
        { step: "04", title: "Metered Delivery", description: "Offloading completes with calibrated meters and digital waybills." },
      ],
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

export const servicesContent: ServicesContent = servicesContentByLocale.tr;

export function getServicesContent(locale: Locale): ServicesContent {
  return servicesContentByLocale[locale];
}
