import { resolveLocale as loc } from "@/i18n/params";
import { VenturesPage, venturesMetadata } from "@/views/ventures";

export async function generateMetadata({ params }: PageProps<"/[locale]/ventures">) {
  return venturesMetadata(await loc(params));
}

export default async function Page({ params }: PageProps<"/[locale]/ventures">) {
  return <VenturesPage locale={await loc(params)} />;
}
