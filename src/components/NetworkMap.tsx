"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { portRegions, type RegionKey } from "@/content/company";
import { landPath } from "@/content/world-land";

// Equirectangular projection of the trade area (lon 28°–126°E, lat 12°S–40°N).
const W = 1000;
const H = 530;
const project = ([lon, lat]: [number, number]) => [((lon - 28) / 98) * W, ((40 - lat) / 52) * H] as const;
const HUB = project([72.95, 18.95]);

const regionColor: Record<RegionKey, string> = {
  isc: "#5fe0f6",
  gcc: "#00ccf1",
  redSea: "#acd8f0",
  farEast: "#0b8ac7",
};

// Label placement per port: [dx, dy, anchor], hand-tuned so neighbouring labels never overlap.
const labelAt: Record<string, [number, number, "start" | "middle" | "end"]> = {
  "Nhava Sheva": [11, 4, "start"],
  Mundra: [-8, -3, "end"],
  Karachi: [-8, -4, "end"],
  Chennai: [-8, 4, "end"],
  Vizag: [8, 4, "start"],
  Tuticorin: [-8, 13, "end"],
  Kolkata: [0, -9, "middle"],
  Cochin: [-8, 4, "end"],
  Colombo: [8, 6, "start"],
  Chittagong: [8, 4, "start"],
  "UAE (all ports)": [0, -10, "middle"],
  Sohar: [8, 6, "start"],
  Salalah: [8, 5, "start"],
  Hamad: [0, 17, "middle"],
  "Umm Qasr": [-8, -2, "end"],
  Kuwait: [-8, 10, "end"],
  Bahrain: [-7, 14, "end"],
  Dammam: [-8, 1, "end"],
  Jeddah: [8, 4, "start"],
  Aqaba: [8, -4, "start"],
  Djibouti: [-8, 9, "end"],
  Sokhna: [0, 16, "middle"],
  "Port Sudan": [-8, 5, "end"],
  Aden: [8, 7, "start"],
  Hodeidah: [8, -1, "start"],
  Shanghai: [-8, 2, "end"],
  Ningbo: [-8, 11, "end"],
  Qingdao: [-8, 4, "end"],
  "Port Klang": [8, -6, "start"],
  Singapore: [8, 9, "start"],
  Belawan: [-8, 0, "end"],
  Jakarta: [-8, 5, "end"],
  Surabaya: [8, 5, "start"],
  Haiphong: [8, 4, "start"],
  "Ho Chi Minh City": [8, 4, "start"],
  Bangkok: [-8, 4, "end"],
};

function arc(to: readonly [number, number]) {
  const [x2, y2] = to;
  const [x1, y1] = HUB;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.22;
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
}

export function NetworkMap({ label, regionLabels, hubLabel }: { label: string; regionLabels: Record<RegionKey, string>; hubLabel: string }) {
  const [active, setActive] = useState<RegionKey | null>(null);
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-center">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-900/60 p-2 sm:p-4">
        <svg ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="h-auto w-full" style={{ direction: "ltr" }}>
          <defs>
            <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.1" fill="white" fillOpacity="0.07" />
            </pattern>
            <radialGradient id="hubGlow">
              <stop offset="0%" stopColor="#00ccf1" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#00ccf1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#dots)" />
          <motion.path
            d={landPath}
            fill="white"
            stroke="#acd8f0"
            strokeWidth={0.6}
            strokeLinejoin="round"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={seen ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "50% 50%" }}
          />
          {[0, 10, 20, 30].map((lat) => {
            const y = project([28, lat])[1];
            return <line key={lat} x1="0" x2={W} y1={y} y2={y} stroke="white" strokeOpacity={lat === 0 ? 0.12 : 0.05} strokeDasharray="4 6" />;
          })}

          {portRegions.map((region, ri) =>
            region.ports.map((port, pi) => {
              if (port.name === "Nhava Sheva") return null;
              const dim = active && active !== region.key;
              const d = arc(project(port.at));
              const transition = { pathLength: { duration: 1.4, delay: ri * 0.35 + pi * 0.06, ease: [0.22, 1, 0.36, 1] as const }, opacity: { duration: 0.4, delay: active === null ? ri * 0.35 : 0 } };
              return (
                <g key={port.name}>
                  {/* Navy casing keeps the light route visible where it crosses the white land. */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#001763"
                    strokeWidth={active === region.key ? 3.6 : 2.8}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={seen ? { pathLength: 1, opacity: dim ? 0.08 : 0.45 } : undefined}
                    transition={transition}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={regionColor[region.key]}
                    strokeWidth={active === region.key ? 1.8 : 1.2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={seen ? { pathLength: 1, opacity: dim ? 0.12 : 0.9 } : undefined}
                    transition={transition}
                  />
                </g>
              );
            }),
          )}

          {portRegions.map((region, ri) =>
            region.ports.map((port, pi) => {
              const [x, y] = project(port.at);
              const dim = active && active !== region.key;
              return (
                <motion.g
                  key={port.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={seen ? { opacity: dim ? 0.3 : 1, scale: 1 } : undefined}
                  transition={{ duration: 0.4, delay: active === null ? 0.9 + ri * 0.35 + pi * 0.06 : 0 }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                >
                  <circle cx={x} cy={y} r="7.5" fill="none" stroke={regionColor[region.key]} strokeOpacity="0.5" />
                  <circle cx={x} cy={y} r="4" fill={regionColor[region.key]} stroke="#001763" strokeWidth="1.6" />
                </motion.g>
              );
            }),
          )}

          {/* Labels last, above every route and marker. Dark text with a white halo reads on both land and sea. */}
          {portRegions.map((region, ri) =>
            region.ports.map((port, pi) => {
              const [x, y] = project(port.at);
              const [dx, dy, anchor] = labelAt[port.name] ?? [8, 4, "start"];
              const hub = port.name === "Nhava Sheva";
              const dim = active && active !== region.key;
              return (
                <motion.text
                  key={port.name}
                  x={x + dx}
                  y={y + dy}
                  textAnchor={anchor}
                  fontSize={hub ? 14 : 11.5}
                  fontWeight={hub ? 800 : 600}
                  fill="#001763"
                  stroke="white"
                  strokeWidth={3}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontFamily="var(--font-latin), sans-serif"
                  initial={{ opacity: 0 }}
                  animate={seen ? { opacity: dim ? 0.25 : 1 } : undefined}
                  transition={{ duration: 0.4, delay: active === null ? 1.1 + ri * 0.35 + pi * 0.06 : 0 }}
                >
                  {port.name}
                </motion.text>
              );
            }),
          )}

          <circle cx={HUB[0]} cy={HUB[1]} r="38" fill="url(#hubGlow)" />
          <motion.circle cx={HUB[0]} cy={HUB[1]} r="9" fill="none" stroke="#00ccf1" strokeWidth="1.5" animate={{ r: [9, 22], opacity: [0.9, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }} />
          <circle cx={HUB[0]} cy={HUB[1]} r="6.5" fill="white" stroke="#00ccf1" strokeWidth="3" />
        </svg>
        <p className="absolute bottom-4 start-5 rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-accent-300 backdrop-blur">{hubLabel}</p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {portRegions.map((region) => (
          <li key={region.key}>
            <button
              type="button"
              onMouseEnter={() => setActive(region.key)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(region.key)}
              onBlur={() => setActive(null)}
              aria-pressed={active === region.key}
              data-tilt
              className="w-full rounded-2xl border border-white bg-white p-4 text-start shadow-card hover:border-accent-400 aria-pressed:border-accent-400"
            >
              <span className="flex items-center gap-2.5 font-semibold text-ink">
                <span className="size-2.5 rounded-full ring-2 ring-navy-900/10" style={{ background: regionColor[region.key] }} aria-hidden />
                {regionLabels[region.key]}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-ink/70 rtl:text-right" dir="ltr">
                {region.ports.map((p) => p.name).join(" · ")}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
