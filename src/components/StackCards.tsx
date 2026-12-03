"use client";

import { useEffect, useRef } from "react";

/**
 * Cards that pin one after another and stack like a deck while scrolling.
 * Each card's scale and shade come from how far the cards after it have slid over it.
 */
export function StackCards({ items }: { items: string[] }) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(list.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      // Reads first: how far (0..1) each card has slid into its pinned position.
      const progress = cards.map((card) => {
        const pinnedTop = parseFloat(getComputedStyle(card).top) || 0;
        const distance = card.getBoundingClientRect().top - pinnedTop;
        return Math.min(1, Math.max(0, 1 - distance / (card.offsetHeight * 0.9)));
      });
      // Then writes: transform and opacity only.
      cards.forEach((card, i) => {
        const depth = progress.slice(i + 1).reduce((sum, p) => sum + p, 0);
        card.style.setProperty("--depth", depth.toFixed(3));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <ol ref={listRef} className="stack-deck flex flex-col gap-[14vh] pb-[6vh]">
      {items.map((item, i) => (
        <li
          key={item}
          style={{ "--i": i } as React.CSSProperties}
          className="stack-card sticky top-[calc(7rem+var(--i)*1.5rem)] flex min-h-48 items-center gap-6 rounded-3xl bg-white p-7 text-ink shadow-[0_-18px_40px_-26px_rgb(0_12_51/0.9)] sm:p-9"
        >
          <span className="font-display text-5xl font-extrabold text-brand-500" dir="ltr">
            0{i + 1}
          </span>
          <p className="text-lg font-medium leading-relaxed text-ink sm:text-xl">{item}</p>
        </li>
      ))}
    </ol>
  );
}
