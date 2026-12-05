import { InvestmentPage } from "@/views/sections";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/investment">) {
  return pageMetadata(await resolveLocale(params), "investment");
}

export default async function Page({ params }: PageProps<"/[locale]/investment">) {
  return <InvestmentPage locale={await resolveLocale(params)} />;
}
