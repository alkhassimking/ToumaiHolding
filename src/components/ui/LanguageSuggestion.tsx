"use client";

import { useSyncExternalStore, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/types";

const KEY = "toumai-lang-chosen";
const SUPPORTED: Locale[] = ["fr", "ar", "en"];

interface Props {
  locale: Locale;
  /** Messages in each target language, so the suggestion reads in the visitor's language. */
  messages: Record<Locale, { text: string; action: string; dismiss: string; langName: string }>;
}

function browserLocale(): Locale | null {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of langs) {
    const code = (l || "").slice(0, 2).toLowerCase() as Locale;
    if (SUPPORTED.includes(code)) return code;
  }
  return null;
}

function readSuggestion(locale: Locale): Locale | null {
  try {
    if (sessionStorage.getItem(KEY)) return null;
  } catch {
    /* storage unavailable */
  }
  const b = browserLocale();
  return b && b !== locale ? b : null;
}

/**
 * Suggests the visitor's browser language when it differs from the page.
 * Never redirects; dismissing or choosing a language is remembered for the session.
 */
export default function LanguageSuggestion({ locale, messages }: Props) {
  const pathname = usePathname() || `/${locale}/`;
  const [hidden, setHidden] = useState(false);
  const target = useSyncExternalStore(
    () => () => {},
    () => readSuggestion(locale),
    () => null
  );

  if (!target || hidden) return null;
  const m = messages[target];
  const href = pathname.replace(/^\/(fr|ar|en)(?=\/|$)/, `/${target}`);
  const remember = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      role="region"
      aria-label={m.langName}
      lang={target}
      dir={target === "ar" ? "rtl" : "ltr"}
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 sm:max-w-md z-[60] panel bg-night-2/95 backdrop-blur-md p-4 shadow-2xl flex flex-wrap items-center gap-3"
    >
      <p className="text-sm text-ivory flex-1 min-w-[12rem]">{m.text}</p>
      <div className="flex gap-2">
        <a href={href} hrefLang={target} onClick={remember} className="btn btn-primary !min-h-10 !px-4 !py-2 text-sm">
          {m.action}
        </a>
        <button
          type="button"
          onClick={() => {
            remember();
            setHidden(true);
          }}
          className="btn btn-ghost !min-h-10 !px-4 !py-2 text-sm"
        >
          {m.dismiss}
        </button>
      </div>
    </div>
  );
}
