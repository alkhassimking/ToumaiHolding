import { HomePage } from "@/views/home";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return pageMetadata(await resolveLocale(params), "home");
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  return <HomePage locale={await resolveLocale(params)} />;
}
