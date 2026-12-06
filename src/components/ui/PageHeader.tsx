import type { ReactNode } from "react";

interface Crumb {
  name: string;
  href?: string;
}

/** Inner-page header: breadcrumb, eyebrow, title, lead, optional aside. */
export default function PageHeader({
  crumbs,
  crumbsLabel,
  eyebrow,
  heading,
  lead,
  aside,
}: {
  crumbs: Crumb[];
  crumbsLabel: string;
  eyebrow: string;
  heading: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="section-alt border-b border-line">
      <div className="container-x pt-32 sm:pt-36 pb-12 sm:pb-16">
        <nav aria-label={crumbsLabel} className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-muted/60">
                    /
                  </span>
                )}
                {c.href ? (
                  <a href={c.href} className="inline-block py-1.5 hover:text-gold-light transition-colors">
                    {c.name}
                  </a>
                ) : (
                  <span aria-current="page" className="text-sand">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-10 items-end">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h1 className="display-xl">{heading}</h1>
            {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
          </div>
          {aside && <div>{aside}</div>}
        </div>
      </div>
    </header>
  );
}
