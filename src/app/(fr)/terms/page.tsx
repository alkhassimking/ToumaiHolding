import { PolicyPage, policyMetadata } from "@/views/legal";

export const metadata = policyMetadata("fr", "terms");

export default function Page() {
  return <PolicyPage locale="fr" page="terms" />;
}
