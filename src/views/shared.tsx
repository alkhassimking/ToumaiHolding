import PageHeader from "@/components/ui/PageHeader";
import { BRAND, CONTACT } from "@/config/site";
import { type Locale, type PageKey, getDictionary, pageHref, localeUrl, PAGE_PATHS } from "@/i18n";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";
import type { ReactNode } from "react";

export const mailto = (subject: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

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

/** Standard header of an inner page (breadcrumb, eyebrow, title, lead). */
export function StandardHeader({ locale, page, aside }: { locale: Locale; page: PageKey; aside?: ReactNode }) {
  const d = getDictionary(locale);
  const m = d.pages[page];
  const { crumbs, script } = crumbsFor(locale, [{ name: d.nav.pages[page], path: PAGE_PATHS[page] }]);
  return (
    <>
      {script}
      <PageHeader crumbs={crumbs} crumbsLabel={d.ui.breadcrumbLabel} eyebrow={m.kicker} heading={m.heading} lead={m.lead || undefined} aside={aside} />
    </>
  );
}

/** Closing call to action of a page. */
export function CtaBand({
  locale,
  title,
  body,
  primary,
  secondary,
  alt = false,
}: {
  locale: Locale;
  title: string;
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  alt?: boolean;
}) {
  const d = getDictionary(locale);
  const p = primary ?? { label: d.ui.contactUs, href: pageHref(locale, "contact") };
  return (
    <section className={`section ${alt ? "section-alt" : ""} border-t border-line`}>
      <div className="container-x grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 lg:gap-16 items-end">
        <div className="max-w-2xl">
          <h2 className="display-lg">{title}</h2>
          <p className="lead mt-4">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={p.href} className="btn btn-primary">
            {p.label}
          </a>
          {secondary && (
            <a href={secondary.href} className="btn btn-secondary">
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
