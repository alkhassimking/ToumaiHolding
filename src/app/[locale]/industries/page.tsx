import { IndustriesPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/industries">) {
  return pageMetadata(await resolveLocale(params), "industries");
}

export default async function Page({ params }: PageProps<"/[locale]/industries">) {
  return <IndustriesPage locale={await resolveLocale(params)} />;
}
