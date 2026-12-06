import { GovernancePage } from "@/views/governance";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/governance">) {
  return pageMetadata(await resolveLocale(params), "governance");
}

export default async function Page({ params }: PageProps<"/[locale]/governance">) {
  return <GovernancePage locale={await resolveLocale(params)} />;
}
