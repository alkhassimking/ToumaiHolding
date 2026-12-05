import type { ReactNode } from "react";
import "../globals.css";
import { baseMetadata, baseViewport, fontClasses } from "@/components/site/SiteShell";

export const metadata = baseMetadata;
export const viewport = baseViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
