import { NewsPage } from "@/views/content";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/news">) {
  return pageMetadata(await resolveLocale(params), "news");
}

export default async function Page({ params }: PageProps<"/[locale]/news">) {
  return <NewsPage locale={await resolveLocale(params)} />;
}
