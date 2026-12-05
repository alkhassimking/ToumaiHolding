import { EcosystemPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/ecosystem">) {
  return pageMetadata(await resolveLocale(params), "ecosystem");
}

export default async function Page({ params }: PageProps<"/[locale]/ecosystem">) {
  return <EcosystemPage locale={await resolveLocale(params)} />;
}
