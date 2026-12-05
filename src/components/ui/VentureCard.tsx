import { ArrowUpRight, ArrowRight } from "lucide-react";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { type Venture, activeUrl } from "@/data/ventures";
import { type Locale, localePath, translations } from "@/i18n";

export default function VentureCard({ venture, locale }: { venture: Venture; locale: Locale }) {
  const t = translations[locale].ventures;
  const url = activeUrl(venture);

  return (
    <article className="group relative glass-gold rounded-2xl p-6 sm:p-7 flex flex-col h-full hover:glow-gold transition-all duration-300">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 shrink-0 flex items-center justify-center">
          <CompanyLogo src={venture.logo} name={venture.name} size={64} />
        </div>
        <div className="min-w-0">
          <h3 className="text-xl text-gold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
            <a
              href={localePath(locale, `/ventures/${venture.slug}/`)}
              className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            >
              {venture.name}
            </a>
          </h3>
          <p className="text-[11px] tracking-[0.18em] uppercase text-silver/70 mt-1.5 font-semibold">
            {venture.sector[locale]}
          </p>
        </div>
      </div>
      <p className="text-silver text-sm leading-relaxed flex-1">{venture.summary[locale]}</p>
      <div className="mt-6 pt-4 border-t border-gold/10 flex items-center justify-between gap-3 text-xs">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener"
            className="relative z-10 inline-flex items-center gap-1.5 text-gold hover:text-gold-light font-semibold"
            dir="ltr"
          >
            {url.replace("https://", "")}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="text-silver/60">{venture.url ? t.domainPending : t.comingSoon}</span>
        )}
        <span className="inline-flex items-center gap-1 text-silver/60 group-hover:text-gold transition-colors">
          {t.details}
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
