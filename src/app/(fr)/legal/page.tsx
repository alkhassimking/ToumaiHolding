import { LegalNoticePage, legalNoticeMetadata } from "@/views/legal";

export const metadata = legalNoticeMetadata("fr");

export default function Page() {
  return <LegalNoticePage locale="fr" />;
}
