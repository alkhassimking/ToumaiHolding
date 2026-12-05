"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Brand from "@/components/ui/Brand";
import CompanyLogo from "@/components/ui/CompanyLogo";
import type { Locale } from "@/i18n/types";

export interface NavLink {
  label: string;
  href: string;
}
export interface NavCompany {
  name: string;
  href: string;
  logo: string | null;
  sector: string;
}
export interface HeaderProps {
  locale: Locale;
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  closeLabel: string;
  languageLabel: string;
  group: { label: string; intro: string; links: NavLink[]; companiesLabel: string; companies: NavCompany[]; viewAll: NavLink };
  activity: { label: string; intro: string; links: NavLink[] };
  links: NavLink[];
  contact: NavLink;
  languages: { locale: Locale; short: string; name: string }[];
}

type MenuId = "group" | "activity" | null;

function rememberLanguage() {
  try {
    sessionStorage.setItem("toumai-lang-chosen", "1");
  } catch {
    /* ignore */
  }
}

export default function Header(p: HeaderProps) {
  const pathname = usePathname() || p.homeHref;
  const [open, setOpen] = useState<MenuId>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const isCurrent = (href: string) => pathname === href;
  const solid = scrolled || open !== null || mobile;

  const toggle = (id: Exclude<MenuId, null>) => setOpen((o) => (o === id ? null : id));

  const langSwitch = (className = "") => (
    <nav aria-label={p.languageLabel} className={`flex items-center rounded-full border border-gold/20 p-1 ${className}`}>
      {p.languages.map((l) => (
        <a
          key={l.locale}
          href={langHref(l.locale)}
          hrefLang={l.locale}
          lang={l.locale}
          onClick={rememberLanguage}
          title={l.name}
          aria-current={l.locale === p.locale ? "true" : undefined}
          className={`min-w-10 h-9 px-2.5 grid place-items-center rounded-full text-[0.8rem] font-semibold transition-colors ${
            l.locale === p.locale ? "bg-gold/20 text-gold-light" : "text-sand hover:text-gold-light"
          }`}
        >
          <span aria-hidden="true">{l.short}</span>
          <span className="sr-only">{l.name}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-night/90 backdrop-blur-xl border-b border-gold/10" : "bg-gradient-to-b from-night/80 to-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4 h-[4.5rem]">
        <a href={p.homeHref} aria-label={p.homeLabel} className="shrink-0">
          <Brand size={34} />
        </a>

        {/* Desktop */}
        <nav aria-label={p.menuLabel} className="hidden lg:flex items-center gap-1">
          {(["group", "activity"] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-expanded={open === id}
              aria-controls={`mega-${id}`}
              onClick={() => toggle(id)}
              className={`inline-flex items-center gap-1.5 px-4 h-11 rounded-full text-[0.92rem] transition-colors ${
                open === id ? "text-gold-light bg-gold/10" : "text-ivory/90 hover:text-gold-light"
              }`}
            >
              {p[id].label}
              <ChevronDown className={`w-4 h-4 transition-transform ${open === id ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          ))}
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className="px-4 h-11 inline-flex items-center rounded-full text-[0.92rem] text-ivory/90 hover:text-gold-light transition-colors aria-[current=page]:text-gold-light"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {langSwitch()}
          <a href={p.contact.href} className="btn btn-ghost !min-h-11 !py-2 text-sm">
            {p.contact.label}
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden grid place-items-center w-12 h-12 rounded-full border border-gold/25 text-gold-light"
          aria-expanded={mobile}
          aria-controls="mobile-nav"
          onClick={() => setMobile((m) => !m)}
        >
          {mobile ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          <span className="sr-only">{mobile ? p.closeLabel : p.menuLabel}</span>
        </button>
      </div>

      {/* Mega menu: group */}
      <div id="mega-group" data-open={open === "group"} className="mega hidden lg:block absolute inset-x-0 top-full bg-night/97 backdrop-blur-xl border-b border-gold/15" hidden={open !== "group"}>
        <div className="container-x py-10 grid grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12">
          <div>
            <p className="font-display text-3xl text-ivory">{p.group.label}</p>
            <p className="text-sand mt-3 text-sm leading-relaxed">{p.group.intro}</p>
            <ul className="mt-6 space-y-1">
              {p.group.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="flex items-center justify-between py-2.5 border-b border-gold/10 text-ivory hover:text-gold-light">
                    {l.label} <span aria-hidden="true" className="rtl-flip inline-block text-gold">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker mb-5">{p.group.companiesLabel}</p>
            <ul className="grid grid-cols-3 gap-2">
              {p.group.companies.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gold/8 border border-transparent hover:border-gold/20 transition-colors">
                    <CompanyLogo src={c.logo} name={c.name} size={36} />
                    <span className="min-w-0">
                      <span className="block text-ivory text-sm font-semibold" dir="ltr">{c.name}</span>
                      <span className="block text-muted text-xs truncate">{c.sector}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={p.group.viewAll.href} className="link-arrow text-sm mt-5">
              {p.group.viewAll.label} <span aria-hidden="true" className="rtl-flip inline-block">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mega menu: activities */}
      <div id="mega-activity" data-open={open === "activity"} className="mega hidden lg:block absolute inset-x-0 top-full bg-night/97 backdrop-blur-xl border-b border-gold/15" hidden={open !== "activity"}>
        <div className="container-x py-10 grid grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12">
          <div>
            <p className="font-display text-3xl text-ivory">{p.activity.label}</p>
            <p className="text-sand mt-3 text-sm leading-relaxed">{p.activity.intro}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {p.activity.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block panel panel-hover p-5">
                  <span className="font-display text-xl text-ivory">{l.label}</span>
                  <span aria-hidden="true" className="rtl-flip inline-block text-gold ms-2">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile */}
      <div id="mobile-nav" hidden={!mobile} className="lg:hidden fixed inset-x-0 top-[4.5rem] bottom-0 bg-night overflow-y-auto border-t border-gold/10">
        <nav aria-label={p.menuLabel} className="container-x py-8 space-y-8">
          {(["group", "activity"] as const).map((id) => (
            <div key={id}>
              <p className="kicker mb-3">{p[id].label}</p>
              <ul>
                {p[id].links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="flex items-center justify-between py-3.5 border-b border-gold/10 text-lg text-ivory" onClick={() => setMobile(false)}>
                      {l.label} <span aria-hidden="true" className="rtl-flip inline-block text-gold">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul>
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex items-center justify-between py-3.5 border-b border-gold/10 text-lg text-ivory" onClick={() => setMobile(false)}>
                  {l.label} <span aria-hidden="true" className="rtl-flip inline-block text-gold">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div>
            <p className="kicker mb-3">{p.group.companiesLabel}</p>
            <ul className="grid grid-cols-2 gap-2">
              {p.group.companies.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="flex items-center gap-2.5 p-2.5 rounded-xl border border-gold/10" onClick={() => setMobile(false)}>
                    <CompanyLogo src={c.logo} name={c.name} size={30} />
                    <span className="text-sm text-ivory" dir="ltr">{c.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
            {langSwitch()}
            <a href={p.contact.href} className="btn btn-primary">{p.contact.label}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
