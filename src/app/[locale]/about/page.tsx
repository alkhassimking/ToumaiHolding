import { AboutPage } from "@/views/about";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return pageMetadata(await resolveLocale(params), "about");
}

export default async function Page({ params }: PageProps<"/[locale]/about">) {
  return <AboutPage locale={await resolveLocale(params)} />;
}
