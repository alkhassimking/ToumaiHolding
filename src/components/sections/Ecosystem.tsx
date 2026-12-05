"use client";

import { useState, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CompanyLogo from "@/components/ui/CompanyLogo";
import { useTranslation } from "@/contexts/LanguageProvider";
import { listedVentures } from "@/data/ventures";
import { localePath } from "@/i18n";
import { ASSETS } from "@/config/site";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useNearViewport } from "@/lib/useNearViewport";

const EcosystemBackground = dynamic(() => import("./EcosystemBackground"), {
  ssr: false,
  loading: () => null,
});

const RADIUS = 340;
const CENTER = 420;

function getPosition(angle: number, radius: number) {
  const rad = (angle - 90) * (Math.PI / 180);
  return { x: CENTER + radius * Math.cos(rad), y: CENTER + radius * Math.sin(rad) };
}

/** Radial map of the ventures registry — works for any number of ventures. */
export default function Ecosystem() {
  const { t, locale } = useTranslation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const ventures = listedVentures;
  // The 3D background (three.js) is only loaded on large screens without reduced motion.
  const sectionRef = useRef<HTMLElement>(null);
  const near = useNearViewport(sectionRef, "0px");
  const show3d = useMediaQuery("(min-width: 1024px) and (prefers-reduced-motion: no-preference)") && near;

  const positions = useMemo(
    () =>
      ventures.map((v, i) => {
        const angle = (360 / ventures.length) * i;
        return { id: v.id, angle, ...getPosition(angle, RADIUS) };
      }),
    [ventures]
  );

  const href = (slug: string) => localePath(locale, `/ventures/${slug}/`);

  return (
    <section ref={sectionRef} id="ecosystem" className="py-20 sm:py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />
      {show3d && <EcosystemBackground />}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader label={t.ecosystem.label} title={t.ecosystem.title} subtitle={t.ecosystem.subtitle} />

        {/* Desktop radial layout */}
        <div className="relative mx-auto hidden lg:block" style={{ maxWidth: 860, height: 860 }} dir="ltr">
          <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${CENTER * 2} ${CENTER * 2}`} aria-hidden="true">
            <defs>
              <filter id="lineGlow">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {positions.map((pos) => {
              const lit = hoveredId === pos.id;
              return (
                <g key={pos.id}>
                  <line
                    x1={CENTER}
                    y1={CENTER}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={lit ? "rgba(212,175,55,0.9)" : "rgba(212,175,55,0.14)"}
                    strokeWidth={lit ? 2.5 : 1}
                    filter={lit ? "url(#lineGlow)" : undefined}
                    style={{ transition: "all 0.45s ease" }}
                  />
                  <circle r="3.5" fill="#f0d78c" opacity={lit ? 1 : 0.5}>
                    <animateMotion dur={`${2.4 + pos.angle / 100}s`} repeatCount="indefinite" path={`M${CENTER},${CENTER} L${pos.x},${pos.y}`} />
                  </circle>
                </g>
              );
            })}
            <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="rgba(212,175,55,0.07)" strokeWidth="1" strokeDasharray="4 12" />
          </svg>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20" style={{ width: 176, height: 176 }}>
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full rounded-full glass-gold glow-gold-strong flex items-center justify-center p-4 relative"
            >
              <div className="absolute inset-0 rounded-full border border-gold/20" />
              <div className="absolute -inset-3 rounded-full border border-gold/10" />
              <Image src={ASSETS.logo} alt={t.hero.brandName} width={128} height={128} className="object-contain relative z-10" />
            </motion.div>
          </div>

          {ventures.map((v) => {
            const pos = positions.find((p) => p.id === v.id)!;
            const lit = hoveredId === v.id;
            return (
              <motion.a
                key={v.id}
                href={href(v.slug)}
                className="absolute z-30 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-2xl"
                style={{ left: `${(pos.x / (CENTER * 2)) * 100}%`, top: `${(pos.y / (CENTER * 2)) * 100}%` }}
                onMouseEnter={() => setHoveredId(v.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(v.id)}
                onBlur={() => setHoveredId(null)}
                animate={{ y: lit ? -8 : 0, scale: lit ? 1.06 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                dir={locale === "ar" ? "rtl" : "ltr"}
              >
                <div className={`rounded-2xl p-4 xl:p-5 w-[12.5rem] xl:w-52 transition-all duration-300 ${lit ? "glass-gold glow-gold-strong border-gold/45" : "glass border border-gold/10"}`}>
                  <div className="flex justify-center mb-3 h-[4.5rem] items-center">
                    <CompanyLogo src={v.logo} name={v.name} size={72} />
                  </div>
                  <p className="text-gold text-sm font-semibold text-center tracking-wide mb-1.5">{v.name}</p>
                  <p className="text-silver/70 text-[11px] text-center leading-snug line-clamp-2">{v.sector[locale]}</p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Mobile / tablet grid */}
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
          {ventures.map((v) => (
            <li key={v.id}>
              <a
                href={href(v.slug)}
                className="glass-gold rounded-2xl p-4 sm:p-5 text-center hover:glow-gold transition-all duration-300 min-h-[160px] h-full flex flex-col items-center justify-center"
              >
                <div className="flex justify-center mb-3 h-16 items-center">
                  <CompanyLogo src={v.logo} name={v.name} size={64} />
                </div>
                <p className="text-gold text-xs sm:text-sm font-semibold mb-1">{v.name}</p>
                <p className="text-silver/70 text-[10px] sm:text-[11px] leading-tight line-clamp-2">{v.sector[locale]}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <a href={localePath(locale, "/ventures/")} className="btn-outline-gold inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium">
            {t.ecosystem.viewAll}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
