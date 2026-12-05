/* eslint-disable @next/next/no-html-link-for-pages -- full page loads: each language has its own root layout */
import type { Metadata } from "next";
import "./globals.css";
import { ASSETS, BRAND } from "@/config/site";

export const metadata: Metadata = {
  title: `404 | ${BRAND.name}`,
  robots: { index: false },
};

/** Trilingual 404 page (served by Cloudflare Pages as 404.html). */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-screen flex items-center justify-center px-6">
        <main className="text-center max-w-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.logo} alt="" width={88} height={88} className="mx-auto mb-8" />
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-4">404</p>
          <h1 className="text-3xl sm:text-4xl font-light text-ivory mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Page introuvable
          </h1>
          <p className="text-silver mb-2">Cette page n’existe pas ou a été déplacée.</p>
          <p className="text-silver mb-2" lang="en">This page does not exist or has moved.</p>
          <p className="text-silver mb-10" lang="ar" dir="rtl">هذه الصفحة غير موجودة أو تم نقلها.</p>
          <nav className="flex flex-wrap justify-center gap-3 text-sm">
            <a href="/" className="btn-outline-gold px-5 py-2.5 rounded-full">Accueil</a>
            <a href="/en/" className="btn-outline-gold px-5 py-2.5 rounded-full" lang="en">Home</a>
            <a href="/ar/" className="btn-outline-gold px-5 py-2.5 rounded-full" lang="ar">الرئيسية</a>
          </nav>
        </main>
      </body>
    </html>
  );
}
