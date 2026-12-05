import type { ReactNode } from "react";

interface Crumb {
  name: string;
  href?: string;
}

/** Inner-page header: breadcrumb, kicker, title, lead, optional aside. */
export default function PageHeader({
  crumbs,
  kicker,
  heading,
  lead,
  aside,
}: {
  crumbs: Crumb[];
  kicker: string;
  heading: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-gold/10 glow-top">
      <div className="absolute inset-0 grain pointer-events-none" aria-hidden="true" />
      <div className="container-x relative pt-32 sm:pt-40 pb-14 sm:pb-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-gold/50">/</span>}
                {c.href ? (
                  <a href={c.href} className="hover:text-gold-light transition-colors">{c.name}</a>
                ) : (
                  <span aria-current="page" className="text-sand">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-10 items-end">
          <div className="max-w-3xl enter">
            <p className="kicker mb-5">{kicker}</p>
            <h1 className="display-lg text-ivory">{heading}</h1>
            {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
          </div>
          {aside && <div className="enter enter-2">{aside}</div>}
        </div>
      </div>
      <div className="sahel-band" aria-hidden="true" />
    </header>
  );
}
