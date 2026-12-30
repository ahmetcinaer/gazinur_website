import type { Locale } from "@/types/content";

export interface ExtrasContent {
  floatingOps: {
    pillLabel: string;
    title: string;
    subtitle: string;
    whatsappLabel: string;
    whatsappHint: string;
    whatsappMessage: string;
    phoneLabel: string;
    phoneHint: string;
    quoteLabel: string;
    quoteHint: string;
    closeAria: string;
  };
}

export const extrasByLocale: Record<Locale, ExtrasContent> = {
  tr: {
    floatingOps: {
      pillLabel: "7/24 Destek Hattı",
      title: "Hızlı Operasyon Hattı",
      subtitle: "Acil sevkiyat veya teklif için doğrudan ulaşın.",
      whatsappLabel: "WhatsApp Destek",
      whatsappHint: "Anlık rota & fiyat sorusu",
      whatsappMessage:
        "Merhaba, Gazinur Petrol Lojistik kurumsal teklif ve sevkiyat planlaması hakkında bilgi almak istiyorum.",
      phoneLabel: "7/24 Sevkiyat Ara",
      phoneHint: "+90 (342) 337 00 00",
      quoteLabel: "Teklif Formuna Git",
      quoteHint: "Tonaj & rota detayı iletin",
      closeAria: "Hızlı iletişim menüsünü kapat",
    },
  },
  en: {
    floatingOps: {
      pillLabel: "24/7 Support Line",
      title: "Quick Operations Line",
      subtitle: "Reach our desk directly for urgent dispatch or quotes.",
      whatsappLabel: "WhatsApp Support",
      whatsappHint: "Instant route & rate inquiry",
      whatsappMessage:
        "Hello, I would like information about Gazinur Petrol Lojistik corporate fuel supply and transport.",
      phoneLabel: "Call 24/7 Dispatch",
      phoneHint: "+90 (342) 337 00 00",
      quoteLabel: "Go to Quote Form",
      quoteHint: "Share tonnage & route details",
      closeAria: "Close quick contact menu",
    },
  },
};

export function getExtrasContent(locale: Locale): ExtrasContent {
  return extrasByLocale[locale];
}
