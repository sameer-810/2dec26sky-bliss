// Projects Natural Earth land (world-atlas, 50m) into the NetworkMap viewBox as one SVG path.
const fs = require("fs");
const path = require("path");
const geoDir = process.argv[2];
const { feature } = require(path.join(geoDir, "node_modules/topojson-client"));
const topo = JSON.parse(fs.readFileSync(path.join(geoDir, "node_modules/world-atlas/land-50m.json"), "utf8"));
const land = feature(topo, topo.objects.land);
const W = 1000, H = 530;
// Points are clamped to a box a little wider than the view, so clamp artefacts stay off-screen.
const clampLon = (v) => Math.min(134, Math.max(20, v));
const clampLat = (v) => Math.min(48, Math.max(-20, v));
const proj = ([lon, lat]) => [((clampLon(lon) - 28) / 98) * W, ((40 - clampLat(lat)) / 52) * H];
let d = "";
const geoms = land.features ? land.features.map((f) => f.geometry) : [land.geometry];
const polys = geoms.flatMap((g) => (g.type === "MultiPolygon" ? g.coordinates : [g.coordinates]));
for (const poly of polys) for (const ring of poly) {
  if (!ring.some(([lon, lat]) => lon > 20 && lon < 134 && lat > -20 && lat < 48)) continue;
  // Drop points closer than 1.6px to the last kept one: invisible at this scale, and keeps the path small.
  const pts = [];
  let lx = Infinity, ly = Infinity;
  for (const p of ring) {
    const [x, y] = proj(p);
    if (Math.hypot(x - lx, y - ly) < 1.6) continue;
    pts.push(`${Math.round(x)} ${Math.round(y)}`);
    lx = x; ly = y;
  }
  if (pts.length > 2) d += "M" + pts.join("L") + "Z";
}
const out = process.argv[3];
fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="#fff" stroke="#acd8f0" stroke-width=".6" stroke-linejoin="round"/></svg>
`);
console.log("chars", d.length);
