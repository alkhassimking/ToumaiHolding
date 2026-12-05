import { InnovationPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/innovation">) {
  return pageMetadata(await resolveLocale(params), "innovation");
}

export default async function Page({ params }: PageProps<"/[locale]/innovation">) {
  return <InnovationPage locale={await resolveLocale(params)} />;
}
