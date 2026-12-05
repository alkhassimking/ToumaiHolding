import { PolicyPage, policyMetadata } from "@/views/legal";

export const metadata = policyMetadata("fr", "cookies");

export default function Page() {
  return <PolicyPage locale="fr" page="cookies" />;
}
