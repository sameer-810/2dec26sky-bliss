"use client";

import { Anchor, ArrowRight, ChevronDown, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { portRegions } from "@/content/company";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CountUp } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;
const portNames = portRegions.flatMap((r) => r.ports.map((p) => p.name));

// Sweeping trade lanes drawn over the right side of the hero, each carrying a vessel.
const lanes = [
  { d: "M -40 520 C 220 340, 520 300, 860 180", end: [860, 180], dur: 9 },
  { d: "M -40 640 C 260 520, 600 470, 860 380", end: [860, 380], dur: 12 },
  { d: "M 120 760 C 360 600, 640 560, 860 560", end: [860, 560], dur: 10.5 },
];

function WaveLayer({ className, opacity }: { className: string; opacity: number }) {
  const d = "M0 40 C 150 10, 350 70, 500 40 S 850 10, 1000 40 S 1350 70, 1500 40 S 1850 10, 2000 40 V 100 H 0 Z";
  return (
    <svg aria-hidden viewBox="0 0 2000 100" preserveAspectRatio="none" className={`absolute bottom-0 h-full w-[200%] ${className}`}>
      <path d={d} fill="white" fillOpacity={opacity} />
    </svg>
  );
}

type HeroProps = { locale: Locale; t: Dictionary["hero"]; stats: Dictionary["stats"] };

export function Hero({ locale, t, stats }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll: image and content drift apart as the hero leaves.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer: layers shift by depth, giving the photo a gentle 3D feel.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const bgX = useTransform(sx, (v) => v * -18);
  const bgY = useTransform(sy, (v) => v * -12);
  const fgX = useTransform(sx, (v) => v * 22);
  const fgY = useTransform(sy, (v) => v * 16);

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  const lines = [t.titleLine1, t.titleLine2];

  return (
    <section ref={ref} onPointerMove={onPointerMove} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 text-white">
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-30">
        <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-8">
          <div className="animate-slow-zoom absolute inset-0">
            <Image src="/images/gallery/tanker-leaving-port.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
          </div>
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-navy-950/95 via-navy-900/75 to-navy-900/30 rtl:bg-gradient-to-l" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-navy-950/80 to-transparent" />
      <div aria-hidden className="hero-light-sweep absolute inset-0 -z-10" />

      {/* Trade lanes with moving vessels (decorative). */}
      <motion.svg
        aria-hidden
        viewBox="0 0 900 800"
        preserveAspectRatio="xMaxYMid slice"
        style={{ x: fgX, y: fgY }}
        className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden h-full w-[62%] md:block rtl:-scale-x-100"
      >
        <defs>
          <linearGradient id="lane" x1="0" x2="1">
            <stop offset="0%" stopColor="#00ccf1" stopOpacity="0" />
            <stop offset="50%" stopColor="#00ccf1" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#5fe0f6" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id="vessel">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#5fe0f6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00ccf1" stopOpacity="0" />
          </radialGradient>
        </defs>
        {lanes.map((lane, i) => (
          <g key={lane.d}>
            <motion.path
              d={lane.d}
              fill="none"
              stroke="url(#lane)"
              strokeWidth="1.4"
              strokeDasharray="2 7"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.8, delay: 0.6 + i * 0.25, ease }}
            />
            {!reduce && (
              <circle r="9" fill="url(#vessel)">
                <animateMotion dur={`${lane.dur}s`} repeatCount="indefinite" path={lane.d} begin={`${1.5 + i * 0.8}s`} />
              </circle>
            )}
          </g>
        ))}
        {/* Port beacons where the lanes arrive. */}
        {lanes.map(({ end: [cx, cy] }, i) => (
          <g key={cx + cy}>
            <motion.circle
              cx={cx}
              cy={cy}
              r="5"
              fill="none"
              stroke="#5fe0f6"
              strokeWidth="1.5"
              animate={reduce ? undefined : { r: [5, 20], opacity: [0.9, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: 2 + i * 0.6, ease: "easeOut" }}
            />
            <motion.circle cx={cx} cy={cy} r="4.5" fill="#00ccf1" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 + i * 0.25 }} style={{ transformOrigin: `${cx}px ${cy}px` }} />
          </g>
        ))}
      </motion.svg>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-page grid items-center gap-12 pb-40 pt-36 lg:grid-cols-[1fr_auto] lg:pt-44">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="eyebrow text-accent-300">
            <motion.span className="h-px bg-accent-400" aria-hidden initial={{ width: 0 }} animate={{ width: 32 }} transition={{ duration: 0.8, ease, delay: 0.2 }} />
            {t.eyebrow}
          </motion.p>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl rtl:leading-[1.35]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? "hero-shine bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent rtl:bg-gradient-to-l" : ""}`}
                  initial={{ y: "105%", rotate: 2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.15 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.8, ease, delay: 0.65 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {t.description}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.8 }} className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact#enquiry`}
              className="hero-cta group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand-500 px-7 py-4 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-brand-500/50"
            >
              <span className="relative">{t.primaryCta}</span>
              <ArrowRight className="relative size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
            </Link>
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10"
            >
              {t.secondaryCta}
            </Link>
          </motion.div>
        </div>

        {/* Floating glass figures (verified company numbers). */}
        <div className="hidden gap-5 lg:grid">
          {[
            { value: 65, suffix: "+", label: stats.ports, Icon: Anchor, delay: 1.0, float: 0 },
            { value: 22, suffix: "", label: stats.countries, Icon: Globe2, delay: 1.2, float: 1.4 },
          ].map(({ value, suffix, label, Icon, delay, float }) => (
            <motion.div key={label} initial={{ opacity: 0, x: 40, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.9, ease, delay }}>
              <motion.div
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: float }}
                className="flex w-64 items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-navy-950/40 backdrop-blur-md"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-400/15 text-accent-300">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-3xl font-extrabold leading-none">
                    <CountUp value={value} suffix={suffix} />
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-white/70">{label}</span>
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Port ticker */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute inset-x-0 bottom-24 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] sm:bottom-32"
        dir="ltr"
      >
        <div className="animate-ticker flex w-max text-sm font-medium uppercase tracking-[0.2em] text-white/45">
          {[...portNames, ...portNames].map((name, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap pr-10">
              {name}
              <span className="size-1 rounded-full bg-accent-400/70" />
            </span>
          ))}
        </div>
      </motion.div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-20 overflow-hidden sm:h-28">
        <WaveLayer className="animate-wave-slow" opacity={0.08} />
        <WaveLayer className="animate-wave start-[-10%]" opacity={0.12} />
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute bottom-0 h-6 w-full sm:h-10">
          <path d="M0 40 C 360 0, 1080 0, 1440 40 Z" fill="white" />
        </svg>
      </div>

      <motion.a
        href="#intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-12 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-white/70 hover:text-white sm:flex rtl:translate-x-1/2"
      >
        {t.scroll}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="size-5" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
