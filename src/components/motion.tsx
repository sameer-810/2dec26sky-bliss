"use client";

import { LazyMotion, MotionConfig, m, useInView, useReducedMotion, useScroll, useTransform, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Loads the animation engine after first paint (`m` components stay tiny) and respects
 * the visitor's reduced-motion setting for every motion component below.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades and lifts its children into view once, when scrolled to. */
export function Reveal({ delay = 0, y = 24, children, ...rest }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay, ease }}
      {...rest}
    >
      {children}
    </m.div>
  );
}

const staggerParent = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const staggerChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

export function Stagger({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <m.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} {...rest}>
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <m.div variants={staggerChild} {...rest}>
      {children}
    </m.div>
  );
}

/** Image unveiled by a clip-path wipe on scroll, then drifting gently (parallax) while the page scrolls. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <m.div
      ref={ref}
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease }}
    >
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
        {children}
      </m.div>
    </m.div>
  );
}

const wordParent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const wordChild = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.7, ease } } };

/** Heading text whose words rise one after another when scrolled into view. */
export function RiseText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <m.span variants={wordParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <m.span variants={wordChild} className="inline-block">
              {word}
            </m.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </m.span>
  );
}

/**
 * Pointer-driven 3D tilt with a moving light for every `[data-tilt]` element (styles in globals.css).
 * One delegated listener, at most one style write per frame; off for touch and reduced motion.
 */
export function TiltEffects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    const reset = (el: HTMLElement) => {
      el.style.setProperty("--fx", "0");
      el.style.setProperty("--fy", "0");
      el.classList.remove("is-tilting");
    };
    const update = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (current && current !== card) reset(current);
      current = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--fx", ((x - 0.5) * 2).toFixed(3));
      card.style.setProperty("--fy", ((y - 0.5) * 2).toFixed(3));
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      card.classList.add("is-tilting");
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => current && (reset(current), (current = null));
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}

/**
 * A dot that tracks the mouse and a ring that trails it, growing over links and buttons.
 * Mouse only; the native cursor stays. The frame loop runs only until the ring catches up.
 */
export function CursorEffects() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const d = dot.current;
    const r = ring.current;
    if (!d || !r || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, rx = 0, ry = 0, frame = 0;
    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const hover = !!(e.target as Element | null)?.closest?.("a, button, [role=button], input, textarea, select, label, [data-tilt]");
      r.classList.toggle("is-hover", hover);
      d.classList.toggle("is-hover", hover);
      document.documentElement.classList.add("cursor-on");
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onDown = () => r.classList.add("is-down");
    const onUp = () => r.classList.remove("is-down");
    const onLeave = () => document.documentElement.classList.remove("cursor-on");
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}

/** Counts from 0 to `value` when scrolled into view. Renders the final value for reduced motion and no-JS. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    // Plain frame loop with an ease-out curve: keeps the animation engine out of the first download.
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 1600);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 4))));
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}
