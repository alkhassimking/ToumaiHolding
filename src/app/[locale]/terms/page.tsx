import { PolicyPage } from "@/views/legal";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">) {
  return pageMetadata(await resolveLocale(params), "terms");
}

export default async function Page({ params }: PageProps<"/[locale]/terms">) {
  return <PolicyPage locale={await resolveLocale(params)} page="terms" />;
}
