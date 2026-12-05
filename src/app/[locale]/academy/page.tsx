import { AcademyPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/academy">) {
  return pageMetadata(await resolveLocale(params), "academy");
}

export default async function Page({ params }: PageProps<"/[locale]/academy">) {
  return <AcademyPage locale={await resolveLocale(params)} />;
}
