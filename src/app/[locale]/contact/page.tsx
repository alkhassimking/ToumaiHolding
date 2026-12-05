import { ContactPage } from "@/views/content";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  return pageMetadata(await resolveLocale(params), "contact");
}

export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  return <ContactPage locale={await resolveLocale(params)} />;
}
