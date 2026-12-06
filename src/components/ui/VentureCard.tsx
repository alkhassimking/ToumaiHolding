import { ArrowRight } from "lucide-react";
import CompanyLogo from "./CompanyLogo";
import StatusBadge from "./StatusBadge";
import { type Venture, activeUrl } from "@/data/ventures";
import { type Locale, getDictionary, localePath } from "@/i18n";

/** Directory card: the whole card links to the company profile. */
export default function VentureCard({ venture, locale, headingLevel = 3 }: { venture: Venture; locale: Locale; headingLevel?: 2 | 3 }) {
  const d = getDictionary(locale);
  const url = activeUrl(venture);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative card card-link p-6 h-full flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-5">
        <CompanyLogo src={venture.logo} name={venture.name} size={52} />
        {venture.status && <StatusBadge status={venture.status} label={d.group.status[venture.status]} />}
      </div>
      <H className="display-md leading-tight">
        <a href={localePath(locale, `/group/${venture.slug}/`)} className="after:absolute after:inset-0 focus-visible:outline-none" dir="ltr">
          {venture.name}
        </a>
      </H>
      <p className="mt-1 text-gold text-sm font-semibold">{venture.sector[locale]}</p>
      <p className="mt-3 text-sand text-[0.95rem] leading-relaxed flex-1">{venture.summary[locale]}</p>
      <div className="mt-5 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted ltr">{url ? url.replace("https://", "") : ""}</span>
        <ArrowRight className="w-4 h-4 text-gold-light rtl-flip transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
      </div>
    </article>
  );
}
