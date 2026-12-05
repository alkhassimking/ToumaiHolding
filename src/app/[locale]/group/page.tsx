import { GroupPage } from "@/views/group";
import { pageMetadata } from "@/lib/seo";
import { resolveLocale } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/group">) {
  return pageMetadata(await resolveLocale(params), "group");
}

export default async function Page({ params }: PageProps<"/[locale]/group">) {
  return <GroupPage locale={await resolveLocale(params)} />;
}
