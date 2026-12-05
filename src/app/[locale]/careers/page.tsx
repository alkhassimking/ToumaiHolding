import { CareersPage } from "@/views/content";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/careers">) {
  return pageMetadata(await resolveLocale(params), "careers");
}

export default async function Page({ params }: PageProps<"/[locale]/careers">) {
  return <CareersPage locale={await resolveLocale(params)} />;
}
