import africaMap from "@/data/africa-map.json";

/** Accurate map of Africa highlighting Chad (server-rendered, CSS-animated). */
export default function AfricaMap({ label, chadLabel }: { label: string; chadLabel: string }) {
  const { viewBox, countries, chad, nodes } = africaMap;
  return (
    <figure className="relative w-full">
      <svg viewBox={viewBox} className="w-full h-auto max-w-xl mx-auto" role="img" aria-label={label} direction="ltr">
        <defs>
          <radialGradient id="af-glow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="rgba(212,175,55,0.14)" />
            <stop offset="100%" stopColor="rgba(212,175,55,0)" />
          </radialGradient>
        </defs>
        <ellipse cx="400" cy="420" rx="340" ry="380" fill="url(#af-glow)" />
        <g fill="rgba(212,175,55,0.04)" stroke="rgba(212,175,55,0.55)" strokeWidth="0.8" strokeLinejoin="round">
          {countries
            .filter((c) => !c.isChad)
            .map((c) => (
              <path key={c.name} d={c.d} />
            ))}
        </g>
        <path d={chad.d} fill="rgba(212,175,55,0.35)" stroke="#f0d78c" strokeWidth="1.6" strokeLinejoin="round" />
        <g fill="none" stroke="rgba(240,215,140,0.55)" strokeWidth="1.1" strokeLinecap="round">
          {nodes.map((n) => (
            <path key={n.name} d={`M${chad.cx} ${chad.cy} L${n.x} ${n.y}`} className="map-route" />
          ))}
        </g>
        {nodes.map((n) => (
          <circle key={`n-${n.name}`} cx={n.x} cy={n.y} r="3" fill="rgba(212,175,55,0.6)" />
        ))}
        <circle cx={chad.cx} cy={chad.cy} r="16" fill="none" stroke="rgba(212,175,55,0.6)" className="eco-pulse" />
        <circle cx={chad.cx} cy={chad.cy} r="7" fill="#d4af37" />
        <circle cx={chad.cx} cy={chad.cy} r="3" fill="#fff7dc" />
        <text x={chad.cx} y={chad.cy + 38} textAnchor="middle" fill="#f0d78c" fontSize="16" fontFamily="var(--font-sans)" fontWeight="600" letterSpacing="3">
          {chadLabel}
        </text>
      </svg>
      <figcaption className="mt-3 text-center text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
