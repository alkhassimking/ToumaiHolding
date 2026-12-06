import map from "@/data/africa-map.json";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/**
 * Map of Africa (Natural Earth 1:50m, equal-area projection) with Chad
 * highlighted and the registered office in N'Djamena marked. Borders are a
 * cached static SVG; labels are HTML so they follow the page language.
 */
export default function AfricaMap({ caption, chadLabel, capitalLabel, eager = false }: { caption: string; chadLabel: string; capitalLabel: string; eager?: boolean }) {
  return (
    <figure className="w-full">
      <div className="relative mx-auto w-full max-w-[34rem]" dir="ltr" style={{ aspectRatio: `${map.width} / ${map.height}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, cached; next/image adds nothing for SVG */}
        <img
          src="/brand/africa-map.svg"
          alt=""
          width={map.width}
          height={map.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 w-full h-full"
        />
        <span
          className="absolute -translate-x-1/2 -translate-y-1/2 text-night font-bold uppercase tracking-[0.06em] text-[clamp(0.55rem,0.45rem+0.35vw,0.74rem)] pointer-events-none"
          style={{ left: pct(map.chad.x + 2, map.width), top: pct(map.chad.y - 4, map.height) }}
        >
          {chadLabel}
        </span>
        <span
          className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory ring-2 ring-night"
          style={{ left: pct(map.capital.x, map.width), top: pct(map.capital.y, map.height) }}
          aria-hidden="true"
        />
        <span
          className="absolute -translate-x-full -translate-y-1/2 pe-3 text-ivory text-[clamp(0.62rem,0.55rem+0.3vw,0.78rem)] font-semibold whitespace-nowrap pointer-events-none"
          style={{ left: pct(map.capital.x, map.width), top: pct(map.capital.y, map.height) }}
        >
          {capitalLabel}
        </span>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
