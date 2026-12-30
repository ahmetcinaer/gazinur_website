import type { Metadata } from "next";
import { KurumsalView } from "@/components/views/KurumsalView";

export const metadata: Metadata = {
  title: "Kurumsal",
  description:
    "Gazinur Petrol Lojistik tarihçesi, şirket profili, misyon, vizyon ve 4 operasyonel ilkesi.",
};

export default function KurumsalPage() {
  return <KurumsalView />;
}
