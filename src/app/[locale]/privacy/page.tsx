import { resolveLocale as loc } from "@/i18n/params";
import { PolicyPage, policyMetadata } from "@/views/legal";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  return policyMetadata(await loc(params), "privacy");
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  return <PolicyPage locale={await loc(params)} page="privacy" />;
}
