/**
 * Generates the map of Africa used on the site:
 *   public/brand/africa-map.svg  (borders, Chad highlighted; cached static file)
 *   src/data/africa-map.json     (viewBox and label positions)
 *
 * Source: Natural Earth 1:50m admin-0 countries (public domain), via the
 * world-atlas package. Projection: Lambert azimuthal equal-area centred on
 * Africa, so areas and proportions are preserved.
 *
 * The tools are not project dependencies. To regenerate:
 *   mkdir /tmp/mapgen && cd /tmp/mapgen && npm i world-atlas@2 topojson-client@3 d3-geo@3
 *   MAPGEN_MODULES=/tmp/mapgen node scripts/generate-africa-map.mjs
 */
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = process.env.MAPGEN_MODULES ? new URL(`file://${process.env.MAPGEN_MODULES.replace(/\/?$/, "/")}`) : import.meta.url;
const require = createRequire(base);
const topology = require("world-atlas/countries-50m.json");
const { feature, merge } = require("topojson-client");
const { geoAzimuthalEqualArea, geoPath } = require("d3-geo");

// ISO 3166-1 numeric codes of African countries and territories.
const AFRICA = new Set(
  "012 024 072 108 120 132 140 148 174 178 180 204 226 231 232 262 266 270 288 324 384 404 426 430 434 450 454 466 478 480 504 508 516 562 566 624 646 678 686 690 694 706 710 716 728 729 732 748 768 788 800 818 834 854 894".split(" ")
);
const CHAD = "148";
// Natural Earth draws Somaliland separately; it is merged into Somalia here.
const SOMALIA = "706";

const geoms = topology.objects.countries.geometries;
const somalia = geoms.filter((g) => g.id === SOMALIA || g.properties.name === "Somaliland");
const others = geoms.filter((g) => AFRICA.has(g.id) && g.id !== SOMALIA);

const features = [
  ...others.map((g) => ({ id: g.id, name: g.properties.name, geo: feature(topology, g) })),
  { id: SOMALIA, name: "Somalia", geo: { type: "Feature", properties: {}, geometry: merge(topology, somalia) } },
];

const W = 800;
const H = 820;
// Frame: Cape Verde to Mauritius, Tunisia to the Cape. Remote sub-Antarctic
// islands fall outside the frame and are clipped.
const frame = { type: "MultiPoint", coordinates: [[-25.4, 16.9], [57.8, -20.4], [10.3, 37.4], [19.9, -34.9], [51.3, 11.9]] };
const projection = geoAzimuthalEqualArea()
  .rotate([-17, -2])
  .fitExtent([[20, 20], [W - 20, H - 20]], frame)
  .clipExtent([[0, 0], [W, H]]);
const path = geoPath(projection).digits(1);

const countries = features
  .map((f) => ({ id: f.id, name: f.name, d: path(f.geo) }))
  .filter((c) => c.d)
  .sort((a, b) => a.name.localeCompare(b.name));
const chad = features.find((f) => f.id === CHAD);
const [cx, cy] = path.centroid(chad.geo);
// N'Djamena, seat of TOUMAI HOLDING CAPITAL.
const [nx, ny] = projection([15.0444, 12.1348]);

const r = (n) => Math.round(n * 10) / 10;
const others2 = countries.filter((c) => c.id !== CHAD).map((c) => c.d).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><title>Africa, Chad highlighted</title>` +
  `<path d="${others2}" fill="#132440" stroke="#d4af37" stroke-opacity=".38" stroke-width=".7" stroke-linejoin="round"/>` +
  `<path d="${path(chad.geo)}" fill="#d4af37" stroke="#f0d78c" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const svgTarget = fileURLToPath(new URL("../public/brand/africa-map.svg", import.meta.url));
writeFileSync(svgTarget, svg);
const out = {
  source: "Natural Earth 1:50m admin-0 countries (public domain), Lambert azimuthal equal-area",
  width: W,
  height: H,
  chad: { x: r(cx), y: r(cy) },
  capital: { name: "N'Djamena", x: r(nx), y: r(ny) },
};
const target = fileURLToPath(new URL("../src/data/africa-map.json", import.meta.url));
writeFileSync(target, JSON.stringify(out, null, 2) + "\n");
console.log(`wrote ${svgTarget} (${svg.length} bytes, ${countries.length} countries) and ${target}`);
