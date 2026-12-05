import { notFound } from "next/navigation";
import { isLocale } from "@/i18n";
import { VenturePage, ventureMetadata } from "@/views/ventures";
import { listedVentures, getVenture } from "@/data/ventures";

export const dynamicParams = false;

export function generateStaticParams() {
  return listedVentures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/ventures/[slug]">) {
  const { locale, slug } = await params;
  const venture = getVenture(slug);
  return venture && isLocale(locale) ? ventureMetadata(locale, venture) : {};
}

export default async function Page({ params }: PageProps<"/[locale]/ventures/[slug]">) {
  const { locale, slug } = await params;
  const venture = getVenture(slug);
  if (!venture || !isLocale(locale)) notFound();
  return <VenturePage locale={locale} venture={venture} />;
}
