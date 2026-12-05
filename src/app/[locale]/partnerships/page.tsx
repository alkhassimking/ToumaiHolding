import { PartnershipsPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/partnerships">) {
  return pageMetadata(await resolveLocale(params), "partnerships");
}

export default async function Page({ params }: PageProps<"/[locale]/partnerships">) {
  return <PartnershipsPage locale={await resolveLocale(params)} />;
}
