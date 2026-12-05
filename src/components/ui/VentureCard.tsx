import { ArrowUpRight } from "lucide-react";
import CompanyLogo from "./CompanyLogo";
import { type Venture, activeUrl } from "@/data/ventures";
import { type Locale, getDictionary, localePath } from "@/i18n";

/** Directory card — the whole card links to the company profile. */
export default function VentureCard({ venture, locale, headingLevel = 3 }: { venture: Venture; locale: Locale; headingLevel?: 2 | 3 }) {
  const d = getDictionary(locale);
  const url = activeUrl(venture);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative panel panel-hover p-6 sm:p-7 h-full flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-6">
        <CompanyLogo src={venture.logo} name={venture.name} size={56} />
        {url ? (
          <span className="text-[0.72rem] text-gold/80 ltr inline-flex items-center gap-1">
            {url.replace("https://", "")}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        ) : (
          <span className="text-[0.72rem] text-muted">{venture.url ? d.ui.domainPending : d.ui.websiteSoon}</span>
        )}
      </div>
      <H className="font-display text-2xl text-ivory leading-tight">
        <a href={localePath(locale, `/group/${venture.slug}/`)} className="after:absolute after:inset-0 after:rounded-[1.25rem] focus-visible:outline-none" dir="ltr">
          {venture.name}
        </a>
      </H>
      <p className="mt-1.5 text-gold text-sm font-semibold">{venture.sector[locale]}</p>
      <p className="mt-4 text-sand text-[0.95rem] leading-relaxed flex-1">{venture.summary[locale]}</p>
      <span className="mt-6 text-sm link-arrow opacity-80 group-hover:opacity-100">
        {d.ui.learnMore}
        <span aria-hidden="true" className="rtl-flip inline-block">→</span>
      </span>
    </article>
  );
}
