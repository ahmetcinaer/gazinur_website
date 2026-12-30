import type {
  FleetInventoryRow,
  Locale,
  MetricItem,
  TankerClass,
  TelemetryFeature,
} from "@/types/content";

export interface FleetContent {
  banner: { eyebrow: string; title: string; subtitle: string; image: string; imageAlt: string };
  metrics: MetricItem[];
  inventorySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tableHeaders: [string, string, string, string, string, string];
    classes: TankerClass[];
    rows: FleetInventoryRow[];
  };
  telemetrySection: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    features: TelemetryFeature[];
  };
  ctaBand: { title: string; subtitle: string; ctaLabel: string; ctaHref: string };
}

export const fleetContentByLocale: Record<Locale, FleetContent> = {
  tr: {
    banner: {
      eyebrow: "FİLO & ALTYAPI • ADR SINIF 3 PARKUR",
      title: "Modern Tanker Filosu ve Dijital İzleme Altyapısı",
      subtitle:
        "Yüksek güvenlikli alüminyum ve paslanmaz çelik tankerlerimiz, kalibreli sayaç donanımımız ve 7/24 telemetri merkezimizle 81 ilde kesintisiz operasyon yürütüyoruz.",
      image: "/images/banner-filo.png",
      imageAlt: "Gazinur özmal ADR tanker filosu",
    },
    metrics: [
      { id: "fleet-count", value: "42 Araç", label: "Özmal ADR Tanker Parkuru", icon: "truck" },
      { id: "capacity", value: "28–42 m³", label: "Çok Bölmeli Taşıma Kapasitesi", icon: "container" },
      { id: "age", value: "3.2 Yıl", label: "Ortalama Euro 6 Filo Yaşı", icon: "refresh-cw" },
      { id: "telemetry", value: "7/24", label: "GPS, Isı ve Kapak Telemetrisi", icon: "activity" },
    ],
    inventorySection: {
      eyebrow: "TEKNİK ENVANTER",
      title: "Filo Kapasite & Donanım Dağılımı",
      subtitle:
        "Her rota ve boşaltım sahasının fiziksel koşullarına uygun tanker konfigürasyonu tahsis edilir.",
      tableHeaders: [
        "Araç Sınıfı",
        "Gövde Malzemesi",
        "Kapasite",
        "Bölme Yapısı",
        "Boşaltım Donanımı",
        "Adet",
      ],
      classes: [
        {
          id: "ana-hat",
          eyebrow: "SINIF 01 • ANA HAT",
          title: "42 m³ Alüminyum Tanker",
          description:
            "Rafineri ve terminallerden istasyonlara yüksek hacimli sevkiyatlar için alttan dolum ve buhar geri dönüşümlü hafif gövde.",
          compartmentsBadge: "6 BAĞIMSIZ BÖLME",
          countBadge: "22 ARAÇ",
        },
        {
          id: "sanayi",
          eyebrow: "SINIF 02 • SANAYİ",
          title: "34 m³ Paslanmaz Çelik Tanker",
          description:
            "Şantiye, maden ve fabrika sahaları için yüksek debili pompa, hortum makarası ve kalibreli dijital sayaç donanımı.",
          compartmentsBadge: "4 MÜHÜRLÜ BÖLME",
          countBadge: "12 ARAÇ",
        },
        {
          id: "bolgesel",
          eyebrow: "SINIF 03 • BÖLGESEL",
          title: "28 m³ Kompakt Dağıtım",
          description:
            "Şehir içi ve dar erişimli tesisler için yüksek manevra kabiliyetli, mobil irsaliye yazıcılı ADR şasi.",
          compartmentsBadge: "3 BAĞIMSIZ BÖLME",
          countBadge: "8 ARAÇ",
        },
      ],
      rows: [
        {
          vehicleClass: "Ana Hat Semi-Treyler",
          material: "5083 Alüminyum Alaşım",
          capacity: "42.000 Lt",
          compartments: "6 Bağımsız Bölme",
          dischargeEquipment: "Alttan Dolum + Buhar Geri Dönüş",
          quantity: 22,
        },
        {
          vehicleClass: "Sanayi & Şantiye Treyleri",
          material: "AISI 304 Paslanmaz Çelik",
          capacity: "34.000 Lt",
          compartments: "4 Mühürlü Bölme",
          dischargeEquipment: "Dijital Sayaç + Yüksek Debili Pompa",
          quantity: 12,
        },
        {
          vehicleClass: "Kompakt Bölgesel Tanker",
          material: "5083 Alüminyum Alaşım",
          capacity: "28.000 Lt",
          compartments: "3 Bağımsız Bölme",
          dischargeEquipment: "40m Hortum Makarası + Mobil Yazıcı",
          quantity: 8,
        },
      ],
    },
    telemetrySection: {
      eyebrow: "DİJİTAL İZLEME & GÜVENLİK",
      title: "Dolumdan Boşaltmaya Tam İzlenebilirlik",
      description:
        "Başpınar OSB operasyon merkezimizden tüm araçların konum, vana durumu, sıcaklık ve hacim verileri anlık olarak takip edilir.",
      image: "/images/terminal-inspection.png",
      imageAlt: "Gazinur tanker dolum terminali ve dijital kontrol altyapısı",
      features: [
        { title: "Elektronik Mühür & Kapak Sensörü", description: "Rota boyunca yetkisiz açılmalara karşı anlık merkez uyarısı." },
        { title: "15°C Sıcaklık Telafili Sayaç", description: "Ortam sıcaklığına göre net litre doğruluğu sağlayan kalibreli ölçüm." },
        { title: "Periyodik TSE & ADR Muayenesi", description: "Yıllık sızdırmazlık, basınç ve emniyet valfi sertifikasyonu." },
      ],
    },
    ctaBand: {
      title: "Projeniz İçin Özel Tanker Tahsisi mi Gerekiyor?",
      subtitle:
        "Hacim ve rota bilgilerinizi paylaşın, operasyon ekibimiz aynı gün uygun araç planlamasını iletsin.",
      ctaLabel: "Teklif Formuna Git",
      ctaHref: "/iletisim#teklif-formu",
    },
  },
  en: {
    banner: {
      eyebrow: "FLEET & INFRASTRUCTURE • ADR CLASS 3",
      title: "Modern Tanker Fleet & Digital Telemetry Infrastructure",
      subtitle:
        "Operating nationwide across 81 provinces with high-safety aluminum and stainless-steel tankers, calibrated meters, and a 24/7 telemetry center.",
      image: "/images/banner-filo.png",
      imageAlt: "Gazinur owned ADR tanker fleet",
    },
    metrics: [
      { id: "fleet-count", value: "42 Units", label: "Owned ADR Tanker Fleet", icon: "truck" },
      { id: "capacity", value: "28–42 m³", label: "Multi-Compartment Capacity", icon: "container" },
      { id: "age", value: "3.2 Yrs", label: "Average Euro 6 Fleet Age", icon: "refresh-cw" },
      { id: "telemetry", value: "24/7", label: "GPS, Temp & Hatch Telemetry", icon: "activity" },
    ],
    inventorySection: {
      eyebrow: "TECHNICAL INVENTORY",
      title: "Fleet Capacity & Equipment Matrix",
      subtitle:
        "Tanker configurations are matched to the access conditions and discharge needs of every route and site.",
      tableHeaders: [
        "Vehicle Class",
        "Tank Material",
        "Capacity",
        "Compartments",
        "Discharge Equipment",
        "Units",
      ],
      classes: [
        {
          id: "ana-hat",
          eyebrow: "CLASS 01 • MAIN LINE",
          title: "42 m³ Aluminum Tanker",
          description:
            "Lightweight body with bottom loading and vapor recovery for high-volume refinery-to-station hauls.",
          compartmentsBadge: "6 COMPARTMENTS",
          countBadge: "22 UNITS",
        },
        {
          id: "sanayi",
          eyebrow: "CLASS 02 • INDUSTRIAL",
          title: "34 m³ Stainless-Steel Tanker",
          description:
            "Equipped with high-flow pump, hose reel, and calibrated digital meter for mines, factories, and sites.",
          compartmentsBadge: "4 SEALED COMPARTMENTS",
          countBadge: "12 UNITS",
        },
        {
          id: "bolgesel",
          eyebrow: "CLASS 03 • REGIONAL",
          title: "28 m³ Compact Distributor",
          description:
            "High-maneuverability ADR chassis with onboard waybill printer for urban and tight-access facilities.",
          compartmentsBadge: "3 COMPARTMENTS",
          countBadge: "8 UNITS",
        },
      ],
      rows: [
        {
          vehicleClass: "Main-Line Semi-Trailer",
          material: "5083 Aluminum Alloy",
          capacity: "42,000 L",
          compartments: "6 Independent",
          dischargeEquipment: "Bottom Loading + Vapor Recovery",
          quantity: 22,
        },
        {
          vehicleClass: "Industrial & Site Trailer",
          material: "AISI 304 Stainless Steel",
          capacity: "34,000 L",
          compartments: "4 Sealed",
          dischargeEquipment: "Digital Meter + High-Flow Pump",
          quantity: 12,
        },
        {
          vehicleClass: "Compact Regional Tanker",
          material: "5083 Aluminum Alloy",
          capacity: "28,000 L",
          compartments: "3 Independent",
          dischargeEquipment: "40m Hose Reel + Mobile Printer",
          quantity: 8,
        },
      ],
    },
    telemetrySection: {
      eyebrow: "DIGITAL MONITORING & SAFETY",
      title: "Full Traceability From Loading to Delivery",
      description:
        "From our Başpınar OIZ control center, live location, valve status, temperature, and volume metrics are tracked continuously.",
      image: "/images/terminal-inspection.png",
      imageAlt: "Gazinur tanker loading terminal and digital telemetry control",
      features: [
        { title: "Electronic Seal & Hatch Sensor", description: "Instant HQ alerts against unauthorized access along the route." },
        { title: "15°C Compensated Metering", description: "Calibrated measurement ensuring net-liter accuracy regardless of ambient heat." },
        { title: "Annual TSE & ADR Inspections", description: "Certified leak-tightness, pressure, and relief-valve compliance." },
      ],
    },
    ctaBand: {
      title: "Need Dedicated Tanker Allocation for Your Project?",
      subtitle:
        "Share your volume and route specs; our dispatch team returns a tailored vehicle plan the same day.",
      ctaLabel: "Go to Quote Form",
      ctaHref: "/iletisim#teklif-formu",
    },
  },
};

export const fleetContent: FleetContent = fleetContentByLocale.tr;

export function getFleetContent(locale: Locale): FleetContent {
  return fleetContentByLocale[locale];
}
