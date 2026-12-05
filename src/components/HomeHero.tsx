"use client";

import Image, { getImageProps } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { heroSlides } from "@/lib/photos";
import { areas } from "@/lib/areas";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

const SLIDE_MS = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  ["24×7", "Phone & WhatsApp"],
  ["Same day", "Nurse visits"],
  ["8 · 12 · 24 hr", "Shift options"],
  [`${areas.length} areas`, "South-east Kolkata"],
];

/** Full-screen photo carousel for the home page banner. */
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;
  const go = useCallback((i: number) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  // warm the next photo (same optimised URL the <Image> will ask for) so the
  // cross-fade never shows an empty frame
  useEffect(() => {
    const next = heroSlides[(index + 1) % count].photo.src;
    const { props } = getImageProps({ src: next, alt: "", fill: true, sizes: "100vw", quality: 75 });
    const img = new window.Image();
    img.sizes = props.sizes ?? "100vw";
    if (props.srcSet) img.srcset = props.srcSet;
    img.src = props.src;
  }, [index, count]);

  const slide = heroSlides[index];

  return (
    <section
      data-nav="dark"
      className="relative isolate -mt-[88px] flex min-h-[640px] items-end overflow-hidden bg-ink text-paper h-[100svh] max-h-[1000px] lg:items-center"
      aria-roledescription="carousel"
      aria-label="Sebaghar home care"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      {/* photos */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
          >
            {/* one image; the crop moves between phone and desktop via CSS variables */}
            <Image
              src={slide.photo.src}
              alt={slide.photo.alt}
              fill
              sizes="100vw"
              quality={75}
              placeholder="blur"
              preload={index === 0}
              className={`object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos-d)] ${slide.flip ? "-scale-x-100" : ""}`}
              style={{ "--pos-m": slide.mobilePosition, "--pos-d": slide.photo.position } as CSSProperties}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* shading so the text always reads */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/25 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/55 lg:to-ink/5" />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-ink/60 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-36 pt-32 sm:px-8 md:pb-28 lg:pb-16 lg:pt-28">
        <div className="max-w-4xl">

          <h1>
            <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-[#f2b796]">
              24×7 Health Care Services · Mukundapur, Kolkata
            </span>
            <AnimatePresence mode="wait">
              <motion.span key={index} className="mt-4 block font-display text-[2.35rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
                {slide.title.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      className={`block ${i === 1 ? "italic text-mint" : ""}`}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-105%", transition: { duration: 0.35, ease: "easeIn" } }}
                      transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.span>
            </AnimatePresence>
          </h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              className="mt-5 min-h-[3.5em] max-w-xl text-base leading-relaxed text-paper/80 sm:mt-6 sm:text-lg"
            >
              {slide.text}
            </motion.p>
          </AnimatePresence>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-4 font-medium text-white transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(31,168,85,0.8)]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Book care on WhatsApp
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-paper/30 bg-paper/5 px-7 py-4 font-medium backdrop-blur-sm transition hover:bg-paper hover:text-ink"
            >
              <PhoneIcon className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-12 hidden max-w-2xl grid-cols-4 gap-6 border-t border-paper/15 pt-7 sm:grid">
          {facts.map(([big, small]) => (
            <div key={small}>
              <p className="font-display text-2xl">{big}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-paper/55">{small}</p>
            </div>
          ))}
        </div>
      </div>

      {/* controls */}
      <div
        className="absolute bottom-20 left-5 flex items-center gap-4 sm:left-8 md:bottom-10 md:left-auto md:right-8 lg:bottom-14 lg:right-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <p className="hidden text-right text-sm text-paper/75 xl:block">
          <span className="font-display text-paper">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1.5 text-paper/40">/</span>
          {String(count).padStart(2, "0")}
          <span className="block text-xs uppercase tracking-[0.16em] text-paper/55">{slide.tag}</span>
        </p>
        <div className="flex gap-1.5" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, i) => (
            <button
              key={s.tag}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.tag}`}
              onClick={() => go(i)}
              className="group relative h-6 w-7 sm:w-9"
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-paper/30 transition group-hover:bg-paper/50">
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-paper"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 bg-paper/5 backdrop-blur-sm transition hover:bg-paper hover:text-ink"
          >
            <ArrowIcon className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 bg-paper/5 backdrop-blur-sm transition hover:bg-paper hover:text-ink"
          >
            <ArrowIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
