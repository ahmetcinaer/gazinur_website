import type { Metadata } from "next";
import { IletisimView } from "@/components/views/IletisimView";

export const metadata: Metadata = {
  title: "İletişim & Teklif Al",
  description:
    "Gazinur Petrol Lojistik Başpınar OSB Gaziantep merkez ofis bilgileri, konum haritası ve B2B kurumsal teklif formu.",
};

export default function IletisimPage() {
  return <IletisimView />;
}
