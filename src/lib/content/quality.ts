import type { CertificateDoc, Locale } from "@/types/content";

export interface QualityContent {
  banner: {
    breadcrumbs: { label: string; href?: string }[];
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  certificatesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadLabel: string;
    items: CertificateDoc[];
  };
  hseSection: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    policyLink: { label: string; href: string };
  };
  supplierBox: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

export const qualityContentByLocale: Record<Locale, QualityContent> = {
  tr: {
    banner: {
      breadcrumbs: [{ label: "Ana Sayfa", href: "/" }, { label: "Kalite & Belgeler" }],
      title: "Kalite, Yetki Belgeleri ve İSG Standartları",
      subtitle:
        "EPDK lisanslarımız, ADR Sınıf 3 uygunluk sertifikalarımız ve uluslararası yönetim sistemlerimizle her sevkiyatta denetlenebilir güven sunuyoruz.",
      image: "/images/banner-kalite.jpg",
      imageAlt: "İSG mühendisi modern akaryakıt terminalinde basınç göstergelerini denetlerken",
    },
    certificatesSection: {
      eyebrow: "YETKİ VE SERTİFİKASYON",
      title: "İndirilebilir Kurumsal Belgelerimiz",
      subtitle:
        "İhale ve tedarikçi değerlendirme süreçleriniz için güncel yetki belgelerimizin özet bilgi formlarını PDF olarak indirebilirsiniz.",
      downloadLabel: "İndir",
      items: [
        {
          id: "epdk",
          title: "EPDK Dağıtım & Taşıma Lisansı",
          code: "No: DAĞ/11420",
          meta: "PDF • Özet Bilgi Formu",
          category: "YETKİ LİSANSI",
          description:
            "Yurt içi akaryakıt dağıtımı, toptan tedarik ve lisanslı tanker taşımacılığı faaliyet yetki özeti.",
          fileUrl: "/docs/epdk-lisans.pdf",
          fileSize: "51 KB",
          icon: "file-check",
        },
        {
          id: "adr",
          title: "ADR Sınıf 3 Uygunluk Belgesi",
          code: "Geçerlilik: 2027",
          meta: "PDF • Özet Bilgi Formu",
          category: "TAŞIMACILIK GÜVENLİĞİ",
          description:
            "UN 1202 / UN 1203 alevlenir sıvı taşımacılığına uygun 42 özmal tankerimizin sertifikasyon kapsamı.",
          fileUrl: "/docs/adr-sinif-3.pdf",
          fileSize: "51 KB",
          icon: "shield-check",
        },
        {
          id: "iso-9001",
          title: "ISO 9001 Kalite Yönetimi",
          code: "Revizyon: 2015",
          meta: "PDF • Özet Bilgi Formu",
          category: "KALİTE YÖNETİMİ",
          description:
            "Dolumdan teslimata standartlaştırılmış sevkiyat, ölçüm doğruluğu ve müşteri memnuniyeti sistemi.",
          fileUrl: "/docs/iso-9001.pdf",
          fileSize: "51 KB",
          icon: "award",
        },
        {
          id: "iso-14001",
          title: "ISO 14001 Çevre Yönetimi",
          code: "Geçerlilik: 2027",
          meta: "PDF • Özet Bilgi Formu",
          category: "ÇEVRE YÖNETİMİ",
          description:
            "Euro 6 emisyon kontrolü, buhar geri dönüşüm (VRU) ve dökülme önleme protokolleri taahhüdü.",
          fileUrl: "/docs/iso-14001.pdf",
          fileSize: "51 KB",
          icon: "leaf",
        },
        {
          id: "iso-45001",
          title: "ISO 45001 İSG Yönetimi",
          code: "Yıllık Denetimli",
          meta: "PDF • Özet Bilgi Formu",
          category: "İSG STANDARTLARI",
          description:
            "Sıfır kaza hedefiyle saha güvenliği, topraklama disiplini ve düzenli risk analizi yönetim sistemi.",
          fileUrl: "/docs/iso-45001.pdf",
          fileSize: "51 KB",
          icon: "hard-hat",
        },
        {
          id: "src-5",
          title: "SRC-5 Sürücü Yetkinlik Dosyası",
          code: "%100 Kadro",
          meta: "PDF • Özet Bilgi Formu",
          category: "SÜRÜCÜ YETKİNLİĞİ",
          description:
            "Tüm tanker sürücülerimizin tehlikeli madde taşıma belgeleri, psikoteknik ve defansif sürüş özeti.",
          fileUrl: "/docs/src-5-yetkinlik.pdf",
          fileSize: "51 KB",
          icon: "user-check",
        },
      ],
    },
    hseSection: {
      eyebrow: "İSG (HSE) POLİTİKASI",
      title: "Sıfır Kaza, Sıfır Çevresel Kayıp ve Tam Uyum",
      description:
        "Tehlikeli madde taşımacılığında güvenliğin bir tercih değil kurumsal zorunluluk olduğuna inanıyoruz. Her yükleme ve boşaltım adımı A Sınıfı İş Güvenliği Uzmanlarımızın oluşturduğu kontrol listeleriyle yürütülür.",
      bullets: [
        "Her sefer öncesi zorunlu topraklama, vana ve sızdırmazlık kontrolü",
        "Araç içi hız sınırı, dijital takograf ve yorgunluk takip protokolleri",
        "Yılda iki kez uygulamalı yangın ve çevresel dökülme müdahale tatbikatı",
        "TÜRKAK akreditasyonlu yıllık dış denetim ve sürekli iyileştirme döngüsü",
      ],
      policyLink: { label: "İSG Politikasının Tamamını Oku", href: "/yasal/isg-politikasi" },
    },
    supplierBox: {
      eyebrow: "İHALE & SATIN ALMA DESTEĞİ",
      title: "Tedarikçi Onay Dosyası Talep Edin",
      description:
        "Kurumsal satın alma ve ihale ön yeterlilik süreçleriniz için asıl onaylı sertifika suretleri, imza sirküleri ve vergi levhasından oluşan eksiksiz dosyayı e-posta adresinize iletelim.",
    },
  },
  en: {
    banner: {
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Quality & Certs" }],
      title: "Quality, Compliance Licenses & HSE Standards",
      subtitle:
        "Backed by EPDK licenses, ADR Class 3 conformity certificates, and international ISO management systems for auditable reliability.",
      image: "/images/banner-kalite.jpg",
      imageAlt: "HSE engineer inspecting pressure gauges at modern fuel terminal",
    },
    certificatesSection: {
      eyebrow: "LICENSES & CERTIFICATIONS",
      title: "Downloadable Corporate Certificates",
      subtitle:
        "Download summary PDF sheets for tender evaluation and supplier pre-qualification reviews.",
      downloadLabel: "Download",
      items: [
        {
          id: "epdk",
          title: "EPDK Distribution & Transport License",
          code: "No: DAĞ/11420",
          meta: "PDF • Summary Sheet",
          category: "OPERATING LICENSE",
          description:
            "Authorization summary for domestic fuel distribution, wholesale supply, and licensed tanker hauling.",
          fileUrl: "/docs/epdk-lisans.pdf",
          fileSize: "51 KB",
          icon: "file-check",
        },
        {
          id: "adr",
          title: "ADR Class 3 Conformity Certificate",
          code: "Valid thru: 2027",
          meta: "PDF • Summary Sheet",
          category: "TRANSPORT SAFETY",
          description:
            "Certification scope covering 42 owned tankers for UN 1202 / UN 1203 flammable liquid transport.",
          fileUrl: "/docs/adr-sinif-3.pdf",
          fileSize: "51 KB",
          icon: "shield-check",
        },
        {
          id: "iso-9001",
          title: "ISO 9001 Quality Management",
          code: "Revision: 2015",
          meta: "PDF • Summary Sheet",
          category: "QUALITY SYSTEM",
          description:
            "Standardized dispatch, metering accuracy, and customer satisfaction procedures from loading to delivery.",
          fileUrl: "/docs/iso-9001.pdf",
          fileSize: "51 KB",
          icon: "award",
        },
        {
          id: "iso-14001",
          title: "ISO 14001 Environmental Management",
          code: "Valid thru: 2027",
          meta: "PDF • Summary Sheet",
          category: "ENVIRONMENT",
          description:
            "Euro 6 emission controls, vapor recovery (VRU), and spill-prevention commitments.",
          fileUrl: "/docs/iso-14001.pdf",
          fileSize: "51 KB",
          icon: "leaf",
        },
        {
          id: "iso-45001",
          title: "ISO 45001 HSE Management",
          code: "Annual Audit",
          meta: "PDF • Summary Sheet",
          category: "HSE STANDARDS",
          description:
            "Field safety, grounding discipline, and systematic risk assessment targeting zero incidents.",
          fileUrl: "/docs/iso-45001.pdf",
          fileSize: "51 KB",
          icon: "hard-hat",
        },
        {
          id: "src-5",
          title: "SRC-5 Driver Competency Dossier",
          code: "100% Roster",
          meta: "PDF • Summary Sheet",
          category: "DRIVER CREDENTIALS",
          description:
            "Hazmat certification, psychotechnical clearance, and defensive driving summary for all active drivers.",
          fileUrl: "/docs/src-5-yetkinlik.pdf",
          fileSize: "51 KB",
          icon: "user-check",
        },
      ],
    },
    hseSection: {
      eyebrow: "HSE POLICY",
      title: "Zero Incidents, Zero Environmental Loss & Full Compliance",
      description:
        "In hazardous-material transport, safety is a non-negotiable obligation. Every loading and offloading step follows checklists governed by our Class-A occupational safety specialists.",
      bullets: [
        "Mandatory grounding, valve & leak check before every dispatch",
        "Speed governors, digital tachographs & fatigue monitoring protocols",
        "Bi-annual live firefighting and environmental spill-response drills",
        "TÜRKAK-accredited annual external audits and continuous improvement",
      ],
      policyLink: { label: "Read Full HSE Policy", href: "/yasal/isg-politikasi" },
    },
    supplierBox: {
      eyebrow: "TENDER & PROCUREMENT SUPPORT",
      title: "Request Supplier Approval Package",
      description:
        "Receive verified certificate copies, signature circulars, and corporate tax records straight to your procurement email.",
    },
  },
};

export const qualityContent: QualityContent = qualityContentByLocale.tr;

export function getQualityContent(locale: Locale): QualityContent {
  return qualityContentByLocale[locale];
}
