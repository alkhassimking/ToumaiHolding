import { PolicyPage } from "@/views/legal";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/cookies">) {
  return pageMetadata(await resolveLocale(params), "cookies");
}

export default async function Page({ params }: PageProps<"/[locale]/cookies">) {
  return <PolicyPage locale={await resolveLocale(params)} page="cookies" />;
}
