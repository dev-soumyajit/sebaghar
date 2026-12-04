"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowIcon } from "./Icons";

type Props = {
  children: React.ReactNode;
  label: string;
  /** Tailwind width classes for each slide */
  slideClass?: string;
  autoplayMs?: number;
  tone?: "light" | "dark";
};

/**
 * Native scroll-snap carousel: touch swipe works out of the box, mouse users can drag,
 * arrows/keys step one slide, and it auto-advances while visible and untouched.
 */
export function Carousel({
  children,
  label,
  slideClass = "w-[84%] sm:w-[56%] lg:w-[36%]",
  autoplayMs = 4800,
  tone = "light",
}: Props) {
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const slideWidth = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      el.scrollTo({ left: Math.min(i * slideWidth(), max), behavior: "smooth" });
    },
    [slideWidth],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      if (dir === 1 && atEnd) return goTo(0);
      if (dir === -1 && el.scrollLeft <= 4) return goTo(slides.length - 1);
      goTo(active + dir);
    },
    [active, goTo, slides.length],
  );

  // which slide is in front
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = slideWidth();
      if (!w) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      setActive(atEnd ? slides.length - 1 : Math.round(el.scrollLeft / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [slideWidth, slides.length]);

  // only autoplay while on screen
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || !autoplayMs) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => step(1), autoplayMs);
    return () => clearTimeout(id);
  }, [visible, paused, autoplayMs, step, active]);

  // mouse drag (touch already scrolls natively)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
    track.current.style.scrollBehavior = "auto";
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const el = track.current;
    const d = drag.current;
    if (!el || !d) return;
    drag.current = null;
    el.style.scrollBehavior = "";
    const w = slideWidth();
    if (w) goTo(Math.round(el.scrollLeft / w));
    window.setTimeout(() => {
      if (track.current) track.current.style.scrollSnapType = "";
    }, 450);
    if (d.moved) {
      // swallow the click that follows a drag so links inside slides don't fire
      const stop = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", stop, { capture: true, once: true });
      window.setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 50);
    }
  };

  const dark = tone === "dark";
  const btn = `flex h-12 w-12 items-center justify-center rounded-full border transition ${
    dark
      ? "border-paper/25 text-paper hover:bg-paper hover:text-ink"
      : "border-ink/15 bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper"
  }`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        endDrag();
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:cursor-grab md:active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        style={{ scrollPaddingInline: "1.25rem" }}
      >
        {slides.map((child, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className={`shrink-0 snap-start select-none ${slideClass}`}
          >
            {child}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex flex-1 items-center gap-4">
          <span className={`font-display text-sm tabular-nums ${dark ? "text-paper/70" : "text-muted"}`}>
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className={`relative h-[2px] max-w-xs flex-1 overflow-hidden rounded-full ${dark ? "bg-paper/20" : "bg-ink/10"}`}>
            <motion.div
              className={`absolute inset-y-0 left-0 ${dark ? "bg-[#f2b796]" : "bg-clay"}`}
              animate={{ width: `${((active + 1) / slides.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => step(-1)} aria-label="Previous slide">
            <ArrowIcon className="h-5 w-5 rotate-180" />
          </button>
          <button type="button" className={btn} onClick={() => step(1)} aria-label="Next slide">
            <ArrowIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
