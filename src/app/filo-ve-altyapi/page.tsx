import type { Metadata } from "next";
import { FiloView } from "@/components/views/FiloView";

export const metadata: Metadata = {
  title: "Filo & Altyapı",
  description:
    "42 araçlık özmal ADR Sınıf 3 tanker filomuz, teknik envanter tablosu ve 7/24 dijital telemetri altyapımız.",
};

export default function FiloVeAltyapiPage() {
  return <FiloView />;
}
