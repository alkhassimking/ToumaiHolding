import { notFound } from "next/navigation";
import { VenturePage } from "@/views/group";
import { listedVentures, getVenture } from "@/data/ventures";
import { isLocale } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return listedVentures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/group/[slug]">) {
  const { locale, slug } = await params;
  const v = getVenture(slug);
  if (!v || !isLocale(locale)) return {};
  return buildMetadata(locale, `/group/${v.slug}/`, `${v.name} — ${v.sector[locale]}`, `${v.summary[locale]} ${v.mission[locale]}`);
}

export default async function Page({ params }: PageProps<"/[locale]/group/[slug]">) {
  const { locale, slug } = await params;
  const v = getVenture(slug);
  if (!v || !isLocale(locale)) notFound();
  return <VenturePage locale={locale} venture={v} />;
}
