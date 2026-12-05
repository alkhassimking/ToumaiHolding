import { VenturesPage, venturesMetadata } from "@/views/ventures";

export const metadata = venturesMetadata("fr");

export default function Page() {
  return <VenturesPage locale="fr" />;
}
