import { PolicyPage } from "@/views/legal";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  return pageMetadata(await resolveLocale(params), "privacy");
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  return <PolicyPage locale={await resolveLocale(params)} page="privacy" />;
}
