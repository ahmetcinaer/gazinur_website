import type { Metadata } from "next";
import { KaliteView } from "@/components/views/KaliteView";

export const metadata: Metadata = {
  title: "Kalite & Belgeler",
  description:
    "EPDK lisansı, ADR Sınıf 3, ISO 9001, ISO 14001, ISO 45001, SRC-5 yetkinlik dosyaları ve İSG politikamız.",
};

export default function KaliteVeBelgelerPage() {
  return <KaliteView />;
}
