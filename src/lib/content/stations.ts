import type { Locale, StationFeatureTile, StationItem } from "@/types/content";

export interface StationsContent {
  banner: { eyebrow: string; title: string; subtitle: string; image: string; imageAlt: string };
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    tiles: StationFeatureTile[];
  };
  stationsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mapEyebrow: string;
    mapTitle: string;
    labels: {
      location: string;
      workingHours: string;
      parking: string;
      fuelTypes: string;
      showOnMap: string;
      directionsCta: string;
      openMapCta: string;
      selectedBadge: string;
    };
    items: StationItem[];
  };
  ctaBand: { title: string; subtitle: string; ctaLabel: string; ctaHref: string };
}

export const stationsContentByLocale: Record<Locale, StationsContent> = {
  tr: {
    banner: {
      eyebrow: "İSTASYONLARIMIZ • STRATEJİK İKMAL AĞI",
      title: "Ana Lojistik Koridorlarındaki İstasyon ve İkmal Noktalarımız",
      subtitle:
        "Ağır vasıta filoları ve bireysel sürücüler için yüksek debili pompalar, taşıt tanıma sistemleri ve 7/24 kesintisiz hizmet sunan istasyon ağımız.",
      image: "/images/banner-istasyonlar.png",
      imageAlt: "Gazinur otoyol akaryakıt istasyonları ağı",
    },
    featured: {
      eyebrow: "KURUMSAL FİLO İKMALİ",
      title: "Ağır Vasıta ve Kurumsal Filolara Özel Altyapı",
      description:
        "Organize sanayi bölgeleri ve ana transit otoyol hatları üzerindeki istasyonlarımız, tır ve tanker manevrasına uygun geniş saha düzeniyle hızlı ikmal imkanı sunar.",
      image: "/images/station-baspinar.png",
      imageAlt: "Gazinur kurumsal filo ikmal istasyonu",
      tiles: [
        { title: "Yüksek Debili Pompa", description: "Ağır vasıta dolum süresini kısaltan yüksek hızlı adalar.", icon: "gauge" },
        { title: "Filo Kart & TTS", description: "Otomatik plaka tanıma ve tek fatura ile filo kontrolü.", icon: "credit-card" },
        { title: "AdBlue® İkmal Ünitesi", description: "Euro 6 ağır vasıtalar için tüm istasyonlarda pompa tipi AdBlue.", icon: "droplet" },
        { title: "7/24 Kesintisiz Hizmet", description: "Geniş tır park alanı, dinlenme ve market olanakları.", icon: "clock" },
      ],
    },
    stationsSection: {
      eyebrow: "BÖLGESEL İKMAL NOKTALARI",
      title: "Aktif İstasyonlarımız",
      subtitle: "Park kapasitesi, yakıt türleri, çalışma saatleri ve canlı Google Maps konumlarıyla 6 stratejik noktamız.",
      mapEyebrow: "GOOGLE MAPS • CANLI KONUM & ROTA",
      mapTitle: "İstasyon Haritası & Yol Tarifi",
      labels: {
        location: "Konum",
        workingHours: "Çalışma Saatleri",
        parking: "Park Alanı",
        fuelTypes: "Yakıt Türleri",
        showOnMap: "Haritada Göster",
        directionsCta: "Yol Tarifi",
        openMapCta: "Google Maps'te Yol Tarifi Al",
        selectedBadge: "Seçili İstasyon",
      },
      items: [
        {
          id: "baspinar",
          regionLabel: "GAZİANTEP — MERKEZ",
          name: "Başpınar OSB İstasyonu",
          address: "4. Organize Sanayi Bölgesi Girişi, Şehitkamil / Gaziantep",
          accessNote: "TAG Otoyolu Başpınar Çıkışı (2.4 km)",
          lat: 37.1482,
          lng: 37.3195,
          coordinates: "37.1482° N, 37.3195° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.1482,37.3195",
          workingHours: "7/24 Kesintisiz (İkmal & Market)",
          parkingInfo: "45 TIR + 20 Binek • Kameralı Güvenlikli Park",
          fuelTypes: ["Euro Dizel", "Benzin 95", "AdBlue® Pompa", "Yüksek Debili TIR"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-baspinar.png",
          imageAlt: "Başpınar OSB İstasyonu",
        },
        {
          id: "nurdagi",
          regionLabel: "GAZİANTEP — OTOYOL",
          name: "Nurdağı TAG Otoyol Noktası",
          address: "TAG Otoyolu Batı Gişeleri Mevkii, Nurdağı / Gaziantep",
          accessNote: "O-52 Otoyolu Doğrudan Bağlantılı",
          lat: 37.1816,
          lng: 36.7364,
          coordinates: "37.1816° N, 36.7364° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.1816,36.7364",
          workingHours: "7/24 Kesintisiz (İkmal, Restoran & Duş)",
          parkingInfo: "65 TIR + 30 Binek • Geniş Manevra & Dinlenme",
          fuelTypes: ["Euro Dizel", "Benzin 95", "AdBlue® Pompa", "LPG", "Yüksek Debili TIR"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-nurdagi.png",
          imageAlt: "Nurdağı TAG Otoyol Noktası",
        },
        {
          id: "adana",
          regionLabel: "ADANA — LOJİSTİK HAT",
          name: "Hacı Sabancı OSB İstasyonu",
          address: "Ceyhan Yolu Üzeri, Sarıçam / Adana",
          accessNote: "D-400 Sanayi Bölgesi Kavşağı (1.2 km)",
          lat: 37.0398,
          lng: 35.5624,
          coordinates: "37.0398° N, 35.5624° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.0398,35.5624",
          workingHours: "7/24 Kesintisiz (İkmal & Filo Kart/TTS)",
          parkingInfo: "40 TIR + 25 Binek • Güvenlikli Gece Parkı",
          fuelTypes: ["Euro Dizel", "Benzin 95", "AdBlue® Pompa", "Filo Kart / TTS"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-adana.png",
          imageAlt: "Hacı Sabancı OSB İstasyonu",
        },
        {
          id: "tarsus",
          regionLabel: "MERSİN — LİMAN HATTI",
          name: "Tarsus Liman Bağlantı Noktası",
          address: "D-400 Karayolu Liman Kavşağı, Tarsus / Mersin",
          accessNote: "Mersin Uluslararası Liman Hattı (18 km)",
          lat: 36.9165,
          lng: 34.8952,
          coordinates: "36.9165° N, 34.8952° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.9165,34.8952",
          workingHours: "7/24 Kesintisiz (İkmal, Kantar & Market)",
          parkingInfo: "55 TIR + 15 Binek • Konteyner & Tanker Parkı",
          fuelTypes: ["Euro Dizel", "AdBlue® Pompa", "Yüksek Debili TIR", "LPG"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-tarsus.png",
          imageAlt: "Tarsus Liman Bağlantı Noktası",
        },
        {
          id: "konya",
          regionLabel: "KONYA — İÇ ANADOLU",
          name: "Konya Organize İkmal Merkezi",
          address: "Ankara Yolu 18. Km, Selçuklu / Konya",
          accessNote: "D-715 Ankara–Konya Ana Arter Üzerinde",
          lat: 37.9884,
          lng: 32.5678,
          coordinates: "37.9884° N, 32.5678° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.9884,32.5678",
          workingHours: "7/24 Kesintisiz (İkmal, Market & Dinlenme)",
          parkingInfo: "50 TIR + 25 Binek • Aydınlatmalı Park Sahası",
          fuelTypes: ["Euro Dizel", "Benzin 95", "AdBlue® Pompa", "Yüksek Debili TIR"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-konya.jpg",
          imageAlt: "Konya Organize İkmal Merkezi",
        },
        {
          id: "birecik",
          regionLabel: "ŞANLIURFA — GÜNEYDOĞU",
          name: "Birecik Transit İstasyonu",
          address: "Gaziantep - Şanlıurfa Karayolu, Birecik / Şanlıurfa",
          accessNote: "Fırat Köprüsü Doğu Yakası Transit Girişi",
          lat: 37.0258,
          lng: 37.9821,
          coordinates: "37.0258° N, 37.9821° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.0258,37.9821",
          workingHours: "7/24 Kesintisiz (İkmal, Market & Dinlenme)",
          parkingInfo: "35 TIR + 20 Binek • Uzun Yol Dinlenme Parkı",
          fuelTypes: ["Euro Dizel", "Benzin 95", "AdBlue® Pompa", "LPG"],
          statusLabel: "7/24 AÇIK",
          image: "/images/station-birecik.jpg",
          imageAlt: "Birecik Transit İstasyonu",
        },
      ],
    },
    ctaBand: {
      title: "Filonuz İçin İstasyon Ağı & Filo Kart Anlaşması Yapın",
      subtitle:
        "Araç sayınıza özel yakıt indirimi ve tek fatura avantajı için kurumsal satış ekibimize ulaşın.",
      ctaLabel: "Filo Kart Başvurusu",
      ctaHref: "/iletisim?talep=filo-kart#teklif-formu",
    },
  },
  en: {
    banner: {
      eyebrow: "STATIONS • STRATEGIC REFUELING NETWORK",
      title: "Stations & Refueling Hubs on Key Transit Corridors",
      subtitle:
        "Equipped with high-flow pumps, automatic vehicle identification (TTS), and 24/7 services for heavy commercial fleets and drivers.",
      image: "/images/banner-istasyonlar.png",
      imageAlt: "Gazinur highway fuel station network",
    },
    featured: {
      eyebrow: "CORPORATE FLEET REFUELING",
      title: "Infrastructure Engineered for Heavy Commercial Fleets",
      description:
        "Located in organized industrial zones and along major motorways, our wide forecourts allow effortless truck and tanker maneuvering.",
      image: "/images/station-baspinar.png",
      imageAlt: "Gazinur corporate fleet refueling station",
      tiles: [
        { title: "High-Flow Pumps", description: "High-speed diesel islands cutting heavy-truck refueling time.", icon: "gauge" },
        { title: "Fleet Card & TTS", description: "Automatic plate recognition and single monthly invoicing.", icon: "credit-card" },
        { title: "AdBlue® Dispensers", description: "Pump-grade AdBlue® for Euro 6 fleets across every site.", icon: "droplet" },
        { title: "24/7 Service", description: "Spacious truck parking, rest areas, and convenience stores.", icon: "clock" },
      ],
    },
    stationsSection: {
      eyebrow: "REGIONAL HUBS",
      title: "Active Stations",
      subtitle: "6 strategic hubs with parking capacity, fuel types, operating hours, and live Google Maps locations.",
      mapEyebrow: "GOOGLE MAPS • LIVE LOCATION & ROUTE",
      mapTitle: "Station Map & Directions",
      labels: {
        location: "Location",
        workingHours: "Working Hours",
        parking: "Parking Capacity",
        fuelTypes: "Fuel Types",
        showOnMap: "Show on Map",
        directionsCta: "Directions",
        openMapCta: "Get Directions on Google Maps",
        selectedBadge: "Selected Hub",
      },
      items: [
        {
          id: "baspinar",
          regionLabel: "GAZİANTEP — HQ",
          name: "Başpınar OIZ Station",
          address: "4th Organized Industrial Zone Entrance, Şehitkamil / Gaziantep",
          accessNote: "TAG Motorway Başpınar Exit (2.4 km)",
          lat: 37.1482,
          lng: 37.3195,
          coordinates: "37.1482° N, 37.3195° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.1482,37.3195",
          workingHours: "Open 24/7 (Fuel & Market)",
          parkingInfo: "45 Trucks + 20 Cars • CCTV Secured Parking",
          fuelTypes: ["Euro Diesel", "Gasoline 95", "AdBlue® Pump", "High-Flow Truck"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-baspinar.png",
          imageAlt: "Başpınar OIZ Station",
        },
        {
          id: "nurdagi",
          regionLabel: "GAZİANTEP — MOTORWAY",
          name: "Nurdağı TAG Motorway Hub",
          address: "TAG Motorway West Toll Plaza, Nurdağı / Gaziantep",
          accessNote: "Direct O-52 Motorway Access",
          lat: 37.1816,
          lng: 36.7364,
          coordinates: "37.1816° N, 36.7364° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.1816,36.7364",
          workingHours: "Open 24/7 (Fuel, Restaurant & Showers)",
          parkingInfo: "65 Trucks + 30 Cars • Wide Turning & Rest Area",
          fuelTypes: ["Euro Diesel", "Gasoline 95", "AdBlue® Pump", "LPG", "High-Flow Truck"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-nurdagi.png",
          imageAlt: "Nurdağı TAG Motorway Hub",
        },
        {
          id: "adana",
          regionLabel: "ADANA — LOGISTICS LINE",
          name: "Hacı Sabancı OIZ Station",
          address: "Ceyhan Highway, Sarıçam / Adana",
          accessNote: "D-400 Industrial Zone Junction (1.2 km)",
          lat: 37.0398,
          lng: 35.5624,
          coordinates: "37.0398° N, 35.5624° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.0398,35.5624",
          workingHours: "Open 24/7 (Fuel & Fleet Card/TTS)",
          parkingInfo: "40 Trucks + 25 Cars • Secured Overnight Park",
          fuelTypes: ["Euro Diesel", "Gasoline 95", "AdBlue® Pump", "Fleet Card / TTS"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-adana.png",
          imageAlt: "Hacı Sabancı OIZ Station",
        },
        {
          id: "tarsus",
          regionLabel: "MERSİN — PORT CORRIDOR",
          name: "Tarsus Port Connection Hub",
          address: "D-400 Highway Port Junction, Tarsus / Mersin",
          accessNote: "Mersin International Port Corridor (18 km)",
          lat: 36.9165,
          lng: 34.8952,
          coordinates: "36.9165° N, 34.8952° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.9165,34.8952",
          workingHours: "Open 24/7 (Fuel, Weighbridge & Market)",
          parkingInfo: "55 Trucks + 15 Cars • Container & Tanker Park",
          fuelTypes: ["Euro Diesel", "AdBlue® Pump", "High-Flow Truck", "LPG"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-tarsus.png",
          imageAlt: "Tarsus Port Connection Hub",
        },
        {
          id: "konya",
          regionLabel: "KONYA — CENTRAL ANATOLIA",
          name: "Konya Industrial Refueling Center",
          address: "Ankara Road Km 18, Selçuklu / Konya",
          accessNote: "On D-715 Ankara–Konya Main Arterial",
          lat: 37.9884,
          lng: 32.5678,
          coordinates: "37.9884° N, 32.5678° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.9884,32.5678",
          workingHours: "Open 24/7 (Fuel, Market & Rest Lounge)",
          parkingInfo: "50 Trucks + 25 Cars • Floodlit Parking Yard",
          fuelTypes: ["Euro Diesel", "Gasoline 95", "AdBlue® Pump", "High-Flow Truck"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-konya.jpg",
          imageAlt: "Konya Industrial Refueling Center",
        },
        {
          id: "birecik",
          regionLabel: "ŞANLIURFA — SOUTHEAST",
          name: "Birecik Transit Station",
          address: "Gaziantep - Şanlıurfa Highway, Birecik / Şanlıurfa",
          accessNote: "Euphrates Bridge East Transit Entry",
          lat: 37.0258,
          lng: 37.9821,
          coordinates: "37.0258° N, 37.9821° E",
          mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.0258,37.9821",
          workingHours: "Open 24/7 (Fuel, Market & Rest Lounge)",
          parkingInfo: "35 Trucks + 20 Cars • Long-Haul Rest Park",
          fuelTypes: ["Euro Diesel", "Gasoline 95", "AdBlue® Pump", "LPG"],
          statusLabel: "OPEN 24/7",
          image: "/images/station-birecik.jpg",
          imageAlt: "Birecik Transit Station",
        },
      ],
    },
    ctaBand: {
      title: "Set Up a Fleet Card & Station Agreement for Your Fleet",
      subtitle:
        "Contact corporate sales for volume-based discounts and single-invoice convenience.",
      ctaLabel: "Apply for Fleet Card",
      ctaHref: "/iletisim?talep=filo-kart#teklif-formu",
    },
  },
};

export const stationsContent: StationsContent = stationsContentByLocale.tr;

export function getStationsContent(locale: Locale): StationsContent {
  return stationsContentByLocale[locale];
}
