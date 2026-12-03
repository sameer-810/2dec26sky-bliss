"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { galleryItems, type GalleryCategory } from "@/content/company";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Filter = "all" | GalleryCategory;
const filters: Filter[] = ["all", "vessels", "ports", "containers", "air", "project", "logistics"];

export function Gallery({ t, limit }: { t: Dictionary["galleryPage"]; limit?: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = galleryItems.filter((g) => filter === "all" || g.category === filter).slice(0, limit);
  const alt = (key: string) => t.alt[key as keyof typeof t.alt] ?? "";

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((i) => (i === null ? i : (i + step + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  function onKeyDown(e: React.KeyboardEvent) {
    const rtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowRight") go(rtl ? -1 : 1);
    if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
  }

  const current = index === null ? null : items[index];

  return (
    <div>
      {!limit && (
        <div role="group" aria-label={t.filterLabel} className="mb-10 flex flex-wrap justify-center gap-2">
          <LayoutGroup>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${filter === f ? "text-white" : "text-muted hover:text-ink"}`}
              >
                {filter === f && <motion.span layoutId="gallery-filter" className="absolute inset-0 -z-0 rounded-full bg-navy-900" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />}
                <span className="relative">{t.filters[f]}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>
      )}

      <motion.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.li
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={!limit && i % 5 === 0 ? "sm:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.openImage}: ${alt(item.key)}`}
                data-tilt
                className="group relative block h-full min-h-64 w-full overflow-hidden rounded-2xl bg-navy-900"
              >
                <Image src={item.src} alt={alt(item.key)} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 p-5 text-start opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-accent-300 rtl:tracking-normal">{t.filters[item.category]}</span>
                    <span className="mt-1 block text-sm font-medium text-white">{alt(item.key)}</span>
                  </span>
                  <Maximize2 className="size-5 shrink-0 text-white" aria-hidden />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        aria-label={current ? alt(current.key) : undefined}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-navy-950/90 backdrop:backdrop-blur-sm"
      >
        {current && index !== null && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center p-4 sm:p-10">
            <div className="pointer-events-auto relative w-full max-w-5xl">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.figure
                  key={current.src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-navy-900">
                    <Image src={current.src} alt={alt(current.key)} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-white/85">
                    <span>{alt(current.key)}</span>
                    <span className="shrink-0 tabular-nums text-white/60">{t.counter.replace("{current}", String(index + 1)).replace("{total}", String(items.length))}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="pointer-events-auto absolute end-4 top-4 sm:end-8 sm:top-8">
              <button type="button" onClick={() => setIndex(null)} aria-label={t.close} className="rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20">
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <button type="button" onClick={() => go(-1)} aria-label={t.previous} className="pointer-events-auto absolute start-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:start-6">
              <ChevronLeft className="size-6 rtl:-scale-x-100" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.next} className="pointer-events-auto absolute end-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 sm:end-6">
              <ChevronRight className="size-6 rtl:-scale-x-100" aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
