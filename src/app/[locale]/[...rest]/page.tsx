import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: "NotFound" });

  return { title: t("title"), alternates: { canonical: null }, robots: { index: false } };
}

export default function CatchAllPage() {
  notFound();
}
