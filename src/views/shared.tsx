import { BRAND } from "@/config/site";
import { type Locale, type PageKey, getDictionary, pageHref, localeUrl, PAGE_PATHS } from "@/i18n";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

/** Breadcrumb items for PageHeader + matching JSON-LD script. */
export function crumbsFor(locale: Locale, trail: { name: string; path: string }[]) {
  const d = getDictionary(locale);
  const items = [{ name: d.ui.breadcrumbHome, path: "/" }, ...trail];
  return {
    crumbs: items.map((c, i) => ({ name: i === 0 ? d.ui.breadcrumbHome : c.name, href: i < items.length - 1 ? `/${locale}${c.path}` : undefined })),
    script: (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd(items.map((c, i) => ({ name: i === 0 ? BRAND.name : c.name, url: localeUrl(locale, c.path) }))))}
      />
    ),
  };
}

export function pageCrumbs(locale: Locale, page: PageKey) {
  const d = getDictionary(locale);
  return crumbsFor(locale, [{ name: d.nav.pages[page], path: PAGE_PATHS[page] }]);
}

export function CtaBand({ locale, title, body, primary, secondary }: {
  locale: Locale;
  title: string;
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  const d = getDictionary(locale);
  const p = primary ?? { label: d.ui.contactUs, href: pageHref(locale, "contact") };
  return (
    <section className="section">
      <div className="container-x">
        <div className="reveal relative overflow-hidden panel px-7 py-14 sm:px-14 sm:py-20 text-center">
          <div className="absolute inset-0 glow-top pointer-events-none" aria-hidden="true" />
          <h2 className="display-lg text-ivory relative max-w-3xl mx-auto">{title}</h2>
          <p className="lead mt-5 max-w-2xl mx-auto relative">{body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 relative">
            <a href={p.href} className="btn btn-primary">{p.label}</a>
            {secondary && <a href={secondary.href} className="btn btn-ghost">{secondary.label}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
