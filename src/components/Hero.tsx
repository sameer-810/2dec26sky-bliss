"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

const ease = [0.22, 1, 0.36, 1] as const;

function WaveLayer({ className, opacity }: { className: string; opacity: number }) {
  const d = "M0 40 C 150 10, 350 70, 500 40 S 850 10, 1000 40 S 1350 70, 1500 40 S 1850 10, 2000 40 V 100 H 0 Z";
  return (
    <svg aria-hidden viewBox="0 0 2000 100" preserveAspectRatio="none" className={`absolute bottom-0 h-full w-[200%] ${className}`}>
      <path d={d} fill="white" fillOpacity={opacity} />
    </svg>
  );
}

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = [t.titleLine1, t.titleLine2];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 text-white">
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-20">
        <div className="animate-slow-zoom absolute inset-0">
          <Image src="/images/gallery/tanker-leaving-port.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/75 to-navy-900/30 rtl:bg-gradient-to-l" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy-950/80 to-transparent" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-page pb-32 pt-36 lg:pt-44">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="eyebrow text-accent-300">
          <span className="h-px w-8 bg-accent-400" aria-hidden />
          {t.eyebrow}
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl rtl:leading-[1.35]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${i === 1 ? "bg-gradient-to-r from-accent-300 to-brand-200 bg-clip-text text-transparent rtl:bg-gradient-to-l" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.15 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.65 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
          {t.description}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.8 }} className="mt-10 flex flex-wrap gap-4">
          <Link
            href={`/${locale}/contact#enquiry`}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:bg-brand-600"
          >
            {t.primaryCta}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10"
          >
            {t.secondaryCta}
          </Link>
        </motion.div>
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
        className="absolute bottom-14 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-white/70 hover:text-white sm:flex rtl:translate-x-1/2"
      >
        {t.scroll}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="size-5" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
