import type { Metadata } from "next";
import Brand from "@/components/ui/Brand";
import { SITE_URL } from "@/config/site";
import { locales, getDictionary, localeUrl, getDir } from "@/i18n";

const fr = getDictionary("fr");

export const metadata: Metadata = {
  title: { absolute: fr.meta.siteTitle },
  description: fr.meta.siteDescription,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: { fr: localeUrl("fr"), ar: localeUrl("ar"), en: localeUrl("en"), "x-default": `${SITE_URL}/` },
  },
};

/**
 * Sends visitors to their browser language (French when none is supported).
 * Search engines and visitors without JavaScript see the language choice.
 */
const detect = `(function(){try{var s=["fr","ar","en"],l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""],t="fr";for(var i=0;i<l.length;i++){var c=String(l[i]).slice(0,2).toLowerCase();if(s.indexOf(c)>-1){t=c;break}}location.replace("/"+t+"/"+location.hash)}catch(e){location.replace("/fr/")}})();`;

export default function RootPage() {
  return (
    <main className="min-h-[100svh] grid place-items-center px-6 glow-top">
      <script dangerouslySetInnerHTML={{ __html: detect }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/fr/" />
      </noscript>
      <div className="text-center">
        <Brand size={64} className="flex-col !gap-5" />
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {locales.map((l) => (
            <li key={l}>
              <a href={`/${l}/`} hrefLang={l} lang={l} dir={getDir(l)} className="btn btn-ghost min-w-36">
                {getDictionary(l).langName}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
