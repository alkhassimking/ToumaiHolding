import { LegalNoticePage } from "@/views/legal";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/legal">) {
  return pageMetadata(await resolveLocale(params), "legal");
}

export default async function Page({ params }: PageProps<"/[locale]/legal">) {
  return <LegalNoticePage locale={await resolveLocale(params)} />;
}
