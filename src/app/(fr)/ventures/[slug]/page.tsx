import { notFound } from "next/navigation";
import { VenturePage, ventureMetadata } from "@/views/ventures";
import { listedVentures, getVenture } from "@/data/ventures";

export const dynamicParams = false;

export function generateStaticParams() {
  return listedVentures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ventures/[slug]">) {
  const venture = getVenture((await params).slug);
  return venture ? ventureMetadata("fr", venture) : {};
}

export default async function Page({ params }: PageProps<"/ventures/[slug]">) {
  const venture = getVenture((await params).slug);
  if (!venture) notFound();
  return <VenturePage locale="fr" venture={venture} />;
}
