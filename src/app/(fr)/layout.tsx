import type { ReactNode } from "react";
import "../globals.css";
import SiteShell, { baseMetadata, baseViewport } from "@/components/site/SiteShell";

export const metadata = baseMetadata;
export const viewport = baseViewport;

/** French — default language, served at the root (/). */
export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="fr">{children}</SiteShell>;
}
