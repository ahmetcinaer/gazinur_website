import type { Metadata } from "next";
import { IstasyonlarView } from "@/components/views/IstasyonlarView";

export const metadata: Metadata = {
  title: "İstasyonlarımız",
  description:
    "Başpınar OSB, Nurdağı TAG Otoyol, Adana, Mersin Tarsus, Konya ve Birecik'teki 7/24 açık kurumsal istasyon ağımız.",
};

export default function IstasyonlarimizPage() {
  return <IstasyonlarView />;
}
