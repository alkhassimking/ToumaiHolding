import { resolveLocale as loc } from "@/i18n/params";
import { LegalNoticePage, legalNoticeMetadata } from "@/views/legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/legal">) {
  return legalNoticeMetadata(await loc(params));
}

export default async function Page({ params }: PageProps<"/[locale]/legal">) {
  return <LegalNoticePage locale={await loc(params)} />;
}
