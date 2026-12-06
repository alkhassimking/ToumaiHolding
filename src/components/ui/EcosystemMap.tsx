"use client";

import { useMemo, useState } from "react";
import TextLink from "./TextLink";

export interface MapVenture {
  id: string;
  name: string;
  cluster: string;
  sector: string;
  summary: string;
  href: string;
}

interface Props {
  hub: string;
  hubSub: string;
  hint: string;
  learnMore: string;
  clusters: { id: string; title: string }[];
  ventures: MapVenture[];
  compact?: boolean;
}

const C = 500;
const R1 = 215; // cluster ring
const R2 = 395; // venture ring

function polar(deg: number, r: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
}

/** Interactive map: holding at the centre, clusters, then companies. */
export default function EcosystemMap({ hub, hubSub, hint, learnMore, clusters, ventures, compact }: Props) {
  const [active, setActive] = useState<string | null>(null);

  const layout = useMemo(() => {
    const step = 360 / clusters.length;
    const cl = clusters.map((c, i) => ({ ...c, angle: i * step, ...polar(i * step, R1) }));
    const vs = cl.flatMap((c) => {
      const members = ventures.filter((v) => v.cluster === c.id);
      const spread = Math.min(18, (step - 8) / Math.max(1, members.length - 1));
      return members.map((v, j) => {
        const angle = c.angle + (j - (members.length - 1) / 2) * spread;
        return { ...v, angle, ...polar(angle, R2) };
      });
    });
    return { cl, vs };
  }, [clusters, ventures]);

  const activeV = layout.vs.find((v) => v.id === active) ?? null;
  const activeCluster = activeV?.cluster ?? null;

  return (
    <div className={`grid ${compact ? "" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"} gap-8 items-center`}>
      <div className="relative mx-auto w-full max-w-[52rem] aspect-[1300/1080]" dir="ltr">
        <svg viewBox="-150 -40 1300 1080" className="absolute inset-0 w-full h-full" role="group" aria-label={hub}>
          <circle cx={C} cy={C} r={R1} fill="none" stroke="rgba(255,255,255,.07)" />
          <circle cx={C} cy={C} r={R2} fill="none" stroke="rgba(255,255,255,.05)" />

          {layout.cl.map((c) => (
            <line key={`l-${c.id}`} x1={C} y1={C} x2={c.x} y2={c.y} className={`eco-line ${activeCluster === c.id ? "is-on" : ""}`} />
          ))}
          {layout.vs.map((v) => {
            const c = layout.cl.find((x) => x.id === v.cluster)!;
            return <line key={`lv-${v.id}`} x1={c.x} y1={c.y} x2={v.x} y2={v.y} className={`eco-line ${active === v.id ? "is-on" : ""}`} />;
          })}

          {/* Hub */}
          <g>
            <circle cx={C} cy={C} r={70} fill="#0e1b30" stroke="#c9a54c" strokeWidth="1.5" />
            <text x={C} y={C - 4} textAnchor="middle" fill="#e1c787" fontSize="30" fontWeight="600" fontFamily="var(--font-display)" letterSpacing="6">TOUMAI</text>
            <text x={C} y={C + 26} textAnchor="middle" fill="#cdd4df" fontSize="15" fontFamily="var(--font-sans)">{hubSub}</text>
          </g>

          {/* Clusters */}
          {layout.cl.map((c) => {
            const on = activeCluster === c.id;
            return (
              <g key={c.id}>
                <circle cx={c.x} cy={c.y} r={on ? 12 : 9} fill={on ? "#e1c787" : "#c9a54c"} />
                {on && (
                  <text x={c.x} y={c.y + (c.y > C ? 36 : -22)} textAnchor="middle" fill="#f6f3ec" fontSize="18" fontFamily="var(--font-sans)" fontWeight="600" stroke="#0a1526" strokeWidth="6" paintOrder="stroke">
                    {c.title}
                  </text>
                )}
              </g>
            );
          })}

          {/* Companies */}
          {layout.vs.map((v) => {
            const on = active === v.id;
            const anchor = v.x < C - 40 ? "end" : v.x > C + 40 ? "start" : "middle";
            const dx = anchor === "end" ? -26 : anchor === "start" ? 26 : 0;
            const dy = anchor === "middle" ? (v.y > C ? 44 : -32) : 6;
            return (
              <a
                key={v.id}
                href={v.href}
                className="eco-node outline-none"
                onMouseEnter={() => setActive(v.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(v.id)}
                onBlur={() => setActive(null)}
                aria-label={`${v.name}, ${v.sector}`}
              >
                <circle cx={v.x} cy={v.y} r={30} fill="transparent" />
                <circle className="ring" cx={v.x} cy={v.y} r={on ? 19 : 15} fill="#0a1526" stroke={on ? "#e1c787" : "rgba(201,165,76,.75)"} strokeWidth={on ? 2.5 : 1.5} />
                <circle cx={v.x} cy={v.y} r={4.5} fill={on ? "#e1c787" : "#c9a54c"} />
                <text x={v.x + dx} y={v.y + dy} textAnchor={anchor} fill={on ? "#ffffff" : "#f6f3ec"} fontSize="27" fontFamily="var(--font-sans)" fontWeight="600" stroke="#0a1526" strokeWidth="5" paintOrder="stroke">
                  {v.name}
                </text>
              </a>
            );
          })}
        </svg>
      </div>

      {!compact && (
        <div className="card p-7 min-h-[15rem]" aria-live="polite">
          {activeV ? (
            <div>
              <p className="text-gold text-sm font-semibold">{layout.cl.find((c) => c.id === activeV.cluster)?.title}</p>
              <p className="display-md mt-1" dir="ltr">{activeV.name}</p>
              <p className="text-ivory/90 mt-3">{activeV.sector}</p>
              <p className="text-sand mt-3 leading-relaxed">{activeV.summary}</p>
              <TextLink href={activeV.href} className="mt-6 text-sm">
                {learnMore}
              </TextLink>
            </div>
          ) : (
            <div>
              <p className="display-md">{hub}</p>
              <p className="text-sand mt-4 leading-relaxed">{hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
