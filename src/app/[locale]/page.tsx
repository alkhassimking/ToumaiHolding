import { resolveLocale as loc } from "@/i18n/params";
import { HomePage, homeMetadata } from "@/views/home";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return homeMetadata(await loc(params));
}

export default function Page() {
  return <HomePage />;
}
