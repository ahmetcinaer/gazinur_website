import type { Metadata } from "next";
import { HizmetlerimizView } from "@/components/views/HizmetlerimizView";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "ADR Sınıf 3 akaryakıt ve tanker lojistiği, toptan akaryakıt tedariki ve depolama & dağıtım yönetimi hizmetlerimiz.",
};

export default function HizmetlerimizPage() {
  return <HizmetlerimizView />;
}
