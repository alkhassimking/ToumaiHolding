import { resolveLocale as loc } from "@/i18n/params";
import { PolicyPage, policyMetadata } from "@/views/legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/cookies">) {
  return policyMetadata(await loc(params), "cookies");
}

export default async function Page({ params }: PageProps<"/[locale]/cookies">) {
  return <PolicyPage locale={await loc(params)} page="cookies" />;
}
