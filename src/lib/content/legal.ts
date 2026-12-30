import type { LegalPageData, Locale } from "@/types/content";

export const legalPages: Record<string, LegalPageData> = {
  kvkk: {
    slug: "kvkk",
    eyebrow: "YASAL BİLGİLENDİRME",
    title: "KVKK Aydınlatma Metni",
    summary:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Gazinur Petrol Lojistik San. ve Tic. A.Ş. tarafından işlenen kişisel verilere ilişkin aydınlatma metnidir.",
    updatedAt: "Ocak 2026",
    sections: [
      {
        heading: "1. Veri Sorumlusunun Kimliği",
        paragraphs: [
          "6698 sayılı Kişisel Verilerin Korunması Kanunu ('KVKK') uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla Gazinur Petrol Lojistik San. ve Tic. A.Ş. (Başpınar (Organize) OSB Mah. 4. Bölge 83412 Nolu Cad. No:14, Şehitkamil / Gaziantep) tarafından aşağıda açıklanan kapsamda işlenmektedir.",
        ],
      },
      {
        heading: "2. İşlenen Kişisel Veriler ve İşleme Amaçları",
        paragraphs: [
          "Kurumsal teklif formu, tedarikçi onay dosyası talebi ve iletişim kanallarımız aracılığıyla paylaşılan ad-soyad, unvan, firma bilgisi, telefon numarası ve e-posta adresi verileriniz aşağıdaki amaçlarla işlenmektedir:",
        ],
        bullets: [
          "Akaryakıt taşımacılığı, toptan tedarik ve filo kart teklif süreçlerinin yürütülmesi",
          "EPDK, vergi ve ticaret mevzuatından doğan yasal yükümlülüklerin yerine getirilmesi",
          "Bilgi güvenliği ve hizmet kalitesi süreçlerinin kayıt altına alınması",
        ],
      },
      {
        heading: "3. Kişisel Verilerin Aktarılması ve Saklama Süresi",
        paragraphs: [
          "Kişisel verileriniz yalnızca yasal zorunluluk hallerinde yetkili kamu kurum ve kuruluşlarıyla veya operasyonun ifası için zorunlu iş ortaklarıyla KVKK'nın 8. ve 9. maddelerine uygun olarak paylaşılabilir. Verileriniz ilgili mevzuatta öngörülen zamanaşımı ve saklama süreleri boyunca güvenli ortamlarda muhafaza edilir.",
        ],
      },
      {
        heading: "4. İlgili Kişinin Hakları (Madde 11)",
        paragraphs: [
          "KVKK'nın 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silme, itiraz etme ve bilgi talep etme haklarınızı kullanmak için info@gazinur.com.tr adresine veya merkez ofis adresimize yazılı olarak başvurabilirsiniz.",
        ],
      },
    ],
  },
  "cerez-politikasi": {
    slug: "cerez-politikasi",
    eyebrow: "YASAL BİLGİLENDİRME",
    title: "Çerez Politikası",
    summary:
      "Web sitemizin güvenli, hızlı ve kesintisiz çalışması için kullanılan çerez türleri ve tercih yönetimi hakkında bilgilendirme metnidir.",
    updatedAt: "Ocak 2026",
    sections: [
      {
        heading: "1. Çerez (Cookie) Nedir?",
        paragraphs: [
          "Çerezler, ziyaret ettiğiniz web siteleri tarafından tarayıcınız aracılığıyla cihazınıza kaydedilen küçük boyutlu metin dosyalarıdır. Sitenin temel işlevlerinin çalışmasını ve kullanıcı deneyiminin iyileştirilmesini sağlar.",
        ],
      },
      {
        heading: "2. Kullanılan Çerez Türleri",
        paragraphs: [
          "Gazinur Petrol Lojistik kurumsal web sitesinde yalnızca teknik gereklilikler ve güvenlik amacıyla zorunlu çerezler kullanılır:",
        ],
        bullets: [
          "Zorunlu Oturum ve Güvenlik Çerezleri: Sayfa geçişleri ve form doğrulama güvenliğini sağlar.",
          "Tercih Çerezleri: Seçtiğiniz dil (TR/EN) ve görünüm (Açık/Koyu tema) ayarlarının hatırlanmasına yardımcı olur.",
        ],
      },
      {
        heading: "3. Çerez Tercihlerinin Yönetimi",
        paragraphs: [
          "Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz.",
        ],
      },
    ],
  },
  "isg-politikasi": {
    slug: "isg-politikasi",
    eyebrow: "KURUMSAL POLİTİKA",
    title: "İş Sağlığı ve Güvenliği (İSG) Politikası",
    summary:
      "Sıfır iş kazası ve sıfır çevresel kayıp hedefiyle yürüttüğümüz akaryakıt taşımacılığı ve saha operasyonlarına ilişkin kurumsal İSG taahhüdümüzdür.",
    updatedAt: "Ocak 2026",
    sections: [
      {
        heading: "1. Temel Yaklaşımımız",
        paragraphs: [
          "Gazinur Petrol Lojistik olarak tüm çalışanlarımızın, sürücülerimizin, iş ortaklarımızın ve faaliyet gösterdiğimiz çevrenin güvenliğini her türlü ticari hedefin üzerinde tutarız. ISO 45001:2018 ve ISO 14001:2015 standartları doğrultusunda proaktif risk yönetimi uygularız.",
        ],
      },
      {
        heading: "2. Operasyonel Güvenlik Taahhütlerimiz",
        paragraphs: [
          "Dolum, nakliye, depolama ve istasyon ikmal süreçlerinin tamamında aşağıdaki güvenlik kurallarını eksiksiz uygularız:",
        ],
        bullets: [
          "Tüm tankerlerin yıllık ADR, sızdırmazlık ve emniyet valfi muayenelerinin zamanında yapılması",
          "Sürücü kadromuzun tamamının güncel SRC-5, psikoteknik ve defansif sürüş belgelerine sahip olması",
          "Dolum ve boşaltım öncesinde zorunlu topraklama, KKD kullanımı ve çevre kontrol listesi doldurulması",
          "Dijital takograf ve 7/24 hız/güzergah izleme ile yorgunluk ve kaza riskinin en aza indirilmesi",
          "Yılda en az iki kez yangın ve dökülme müdahale tatbikatının gerçekleştirilmesi",
        ],
      },
    ],
  },
  "bilgi-toplumu-hizmetleri": {
    slug: "bilgi-toplumu-hizmetleri",
    eyebrow: "KURUMSAL ŞEFFAFLIK",
    title: "Bilgi Toplumu Hizmetleri",
    summary:
      "6102 sayılı Türk Ticaret Kanunu'nun 1524. maddesi uyarınca Gazinur Petrol Lojistik San. ve Tic. A.Ş. kurumsal künye ve bilgilendirme kaydıdır.",
    updatedAt: "Ocak 2026",
    sections: [
      {
        heading: "Şirket Künye Bilgileri",
        paragraphs: [
          "Şirketimizin güncel ticaret sicil, vergi ve iletişim kayıtları aşağıda kamuoyunun bilgisine sunulmuştur:",
        ],
        bullets: [
          "Ticaret Unvanı: Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
          "MERSİS Numarası: 0389-0412-8810-0014",
          "Vergi Dairesi / Vergi Numarası: Şehitkamil V.D. / 3890412881",
          "Merkez Adresi: Başpınar (Organize) OSB Mah. 4. Bölge 83412 Nolu Cad. No:14, Şehitkamil / Gaziantep",
          "EPDK Lisans Referansı: DAĞ/11420",
          "Telefon: +90 (342) 337 00 00",
          "Kurumsal E-posta: info@gazinur.com.tr",
        ],
      },
    ],
  },
};

export const legalPagesEn: Record<string, LegalPageData> = {
  kvkk: {
    slug: "kvkk",
    eyebrow: "LEGAL NOTICE",
    title: "KVKK Privacy Notice",
    summary:
      "Information notice regarding personal data processed by Gazinur Petrol Lojistik San. ve Tic. A.Ş. under Turkish Personal Data Protection Law No. 6698.",
    updatedAt: "January 2026",
    sections: [
      {
        heading: "1. Data Controller",
        paragraphs: [
          "Under Law No. 6698 ('KVKK'), your personal data is processed by Gazinur Petrol Lojistik San. ve Tic. A.Ş. (Başpınar OIZ Zone 4, Street 83412 No:14, Şehitkamil / Gaziantep, Türkiye).",
        ],
      },
      {
        heading: "2. Purposes of Processing",
        paragraphs: [
          "Contact details submitted via quote forms or supplier package requests are processed strictly to:",
        ],
        bullets: [
          "Evaluate fuel supply, tanker transport, and Fleet Card requests",
          "Fulfill statutory EPDK, tax, and commercial obligations",
          "Maintain information security and service quality records",
        ],
      },
      {
        heading: "3. Data Subject Rights",
        paragraphs: [
          "You may exercise your rights under Article 11 of KVKK by emailing info@gazinur.com.tr or writing to our headquarters address.",
        ],
      },
    ],
  },
  "cerez-politikasi": {
    slug: "cerez-politikasi",
    eyebrow: "LEGAL NOTICE",
    title: "Cookie Policy",
    summary:
      "Overview of strictly necessary cookies and preference storage used on this website.",
    updatedAt: "January 2026",
    sections: [
      {
        heading: "1. Cookies Used",
        paragraphs: [
          "Gazinur Petrol Lojistik uses only essential technical and preference storage (such as your selected TR/EN display language and Light/Dark theme preference) to keep forms secure and responsive.",
        ],
      },
      {
        heading: "2. Managing Preferences",
        paragraphs: [
          "You may clear or block cookies anytime from your browser settings.",
        ],
      },
    ],
  },
  "isg-politikasi": {
    slug: "isg-politikasi",
    eyebrow: "CORPORATE POLICY",
    title: "Health, Safety & Environment (HSE) Policy",
    summary:
      "Our corporate HSE commitment built around zero incidents and zero environmental loss.",
    updatedAt: "January 2026",
    sections: [
      {
        heading: "1. Safety Standards",
        paragraphs: [
          "All loading, hauling, storage, and station refueling operations comply with ISO 45001:2018, ISO 14001:2015, and ADR Class 3 rules.",
        ],
        bullets: [
          "Annual ADR leak-tightness and relief-valve inspections on all 42 tankers",
          "100% SRC-5, psychotechnical, and defensive driving certification for drivers",
          "Mandatory grounding, PPE, and environmental checklists before every fill",
          "Bi-annual firefighting and spill-response drills",
        ],
      },
    ],
  },
  "bilgi-toplumu-hizmetleri": {
    slug: "bilgi-toplumu-hizmetleri",
    eyebrow: "CORPORATE DISCLOSURE",
    title: "Information Society Services",
    summary:
      "Statutory company registry details pursuant to Article 1524 of the Turkish Commercial Code.",
    updatedAt: "January 2026",
    sections: [
      {
        heading: "Company Registry Information",
        paragraphs: ["Official corporate identification records:"],
        bullets: [
          "Legal Name: Gazinur Petrol Lojistik San. ve Tic. A.Ş.",
          "MERSIS No: 0389-0412-8810-0014",
          "Tax Office / No: Şehitkamil V.D. / 3890412881",
          "HQ Address: Başpınar OIZ, Zone 4, Street 83412 No:14, Şehitkamil / Gaziantep",
          "EPDK License Ref: DAĞ/11420",
          "Phone: +90 (342) 337 00 00 | Email: info@gazinur.com.tr",
        ],
      },
    ],
  },
};

export const legalSlugs = Object.keys(legalPages);

export function getLegalPage(slug: string, locale: Locale): LegalPageData | undefined {
  return locale === "en" ? legalPagesEn[slug] : legalPages[slug];
}
