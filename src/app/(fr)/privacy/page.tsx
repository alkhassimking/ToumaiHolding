import { PolicyPage, policyMetadata } from "@/views/legal";

export const metadata = policyMetadata("fr", "privacy");

export default function Page() {
  return <PolicyPage locale="fr" page="privacy" />;
}
