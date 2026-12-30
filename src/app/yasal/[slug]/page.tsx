import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages, legalSlugs } from "@/lib/content/legal";
import { LegalView } from "@/components/views/LegalView";

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = legalPages[slug];
  if (!page) {
    return { title: "Sayfa Bulunamadı" };
  }
  return {
    title: page.title,
    description: page.summary,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = legalPages[slug];

  if (!page) {
    notFound();
  }

  return <LegalView slug={slug} />;
}
