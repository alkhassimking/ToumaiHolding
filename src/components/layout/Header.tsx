"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Brand from "@/components/ui/Brand";
import type { Locale, MenuId } from "@/i18n/types";

export interface NavLink {
  label: string;
  href: string;
}
export interface NavMenu {
  id: MenuId;
  label: string;
  intro: string;
  items: NavLink[];
}
export interface HeaderProps {
  locale: Locale;
  homeHref: string;
  homeLabel: string;
  navLabel: string;
  openLabel: string;
  closeLabel: string;
  languageLabel: string;
  menus: NavMenu[];
  languages: { locale: Locale; short: string; name: string }[];
}

function rememberLanguage() {
  try {
    sessionStorage.setItem("toumai-lang-chosen", "1");
  } catch {
    /* storage unavailable: nothing to remember */
  }
}

export default function Header(p: HeaderProps) {
  const pathname = usePathname() || p.homeHref;
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const langHref = (l: Locale) => pathname.replace(/^\/(fr|ar|en)(?=\/|$)/, `/${l}`);
  const current = (href: string) => href.split("#")[0] === pathname && !href.includes("#");
  const menuActive = (m: NavMenu) => m.items.some((i) => !i.href.includes("#") && i.href === pathname);

  const langSwitch = (
    <nav aria-label={p.languageLabel} className="flex w-fit items-center border border-line rounded-[2px]">
      {p.languages.map((l) => (
        <a
          key={l.locale}
          href={langHref(l.locale)}
          hrefLang={l.locale}
          lang={l.locale}
          onClick={rememberLanguage}
          title={l.name}
          aria-current={l.locale === p.locale ? "true" : undefined}
          className={`min-w-11 h-10 px-2 grid place-items-center text-[0.8rem] font-semibold transition-colors ${
            l.locale === p.locale ? "bg-ivory/10 text-gold-light" : "text-sand hover:text-gold-light"
          }`}
        >
          <span aria-hidden="true">{l.short}</span>
          <span className="sr-only">{l.name}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50 bg-night border-b border-line">
      <div className="container-x flex items-center justify-between gap-6 h-[4.5rem]">
        <a href={p.homeHref} aria-label={p.homeLabel} className="shrink-0">
          <Brand size={32} />
        </a>

        {/* Desktop */}
        <nav aria-label={p.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {p.menus.map((m) => (
              <li key={m.id} className="relative">
                <button
                  type="button"
                  aria-expanded={open === m.id}
                  aria-controls={`menu-${m.id}`}
                  onClick={() => setOpen((o) => (o === m.id ? null : m.id))}
                  className={`inline-flex items-center gap-1.5 px-3.5 h-11 text-[0.9rem] font-medium transition-colors ${
                    open === m.id || menuActive(m) ? "text-gold-light" : "text-ivory/90 hover:text-gold-light"
                  }`}
                >
                  {m.label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${open === m.id ? "rotate-180" : ""}`} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <div
                  id={`menu-${m.id}`}
                  hidden={open !== m.id}
                  className={`dropdown absolute top-[calc(100%+0.85rem)] w-[20rem] card bg-night-2 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] ${
                    m.id === "contact" || m.id === "media" ? "end-0" : "start-0"
                  }`}
                >
                  <p className="text-sm text-muted leading-relaxed mb-3">{m.intro}</p>
                  <ul>
                    {m.items.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          onClick={() => setOpen(null)}
                          aria-current={current(l.href) ? "page" : undefined}
                          className="block py-2.5 border-t border-line text-ivory hover:text-gold-light aria-[current=page]:text-gold-light transition-colors"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">{langSwitch}</div>

        <button
          type="button"
          className="lg:hidden grid place-items-center w-12 h-12 border border-line rounded-[2px] text-ivory"
          aria-expanded={mobile}
          aria-controls="mobile-nav"
          onClick={() => setMobile((v) => !v)}
        >
          {mobile ? <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />}
          <span className="sr-only">{mobile ? p.closeLabel : p.openLabel}</span>
        </button>
      </div>

      {/* Mobile */}
      <div id="mobile-nav" hidden={!mobile} className="lg:hidden fixed inset-x-0 top-[4.5rem] bottom-0 bg-night overflow-y-auto overscroll-contain border-t border-line">
        <nav aria-label={p.navLabel} className="container-x py-6">
          <div className="pb-6">{langSwitch}</div>
          {p.menus.map((m) => (
            <div key={m.id} className="py-5 border-t border-line">
              <p className="eyebrow mb-2">{m.label}</p>
              <ul>
                {m.items.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setMobile(false)}
                      aria-current={current(l.href) ? "page" : undefined}
                      className="flex items-center min-h-12 text-[1.05rem] text-ivory aria-[current=page]:text-gold-light"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
