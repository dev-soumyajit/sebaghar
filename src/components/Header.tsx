"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { PhoneIcon } from "./Icons";
import { nav, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Full-width and transparent at the top of the page; as soon as you scroll it
 * shrinks into a floating glass pill. The pill reads what is underneath it:
 * over a photo or dark section (marked data-nav="dark") it turns into dark glass
 * with light text, over light sections it is light glass — so it never flashes
 * white over a dark background.
 */
export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(overHero);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      // which section sits behind the middle of the bar?
      const probe = 40;
      const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-nav="dark"]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setOverDark(dark);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pill = scrolled || open;
  // light (white) text whenever a dark photo/section is behind the bar; the open
  // mobile menu is cream, so it always uses dark text
  const light = overDark && !open;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-5">
        <div
          className={`pointer-events-auto mx-auto flex items-center justify-between border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            pill
              ? `mt-3 max-w-5xl rounded-full py-2 pl-4 pr-2 backdrop-blur-xl sm:pl-5 ${
                  light
                    ? "border-paper/15 bg-ink/45 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.6)]"
                    : "border-ink/10 bg-paper/80 shadow-[0_18px_40px_-22px_rgba(19,48,43,0.45)]"
                }`
              : "mt-0 max-w-7xl rounded-none border-transparent bg-transparent px-2 py-5 sm:px-3"
          }`}
        >
          <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)} className="shrink-0">
            <Logo tone={light ? "light" : "color"} compact={pill} />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative isolate rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
                    light ? "text-paper/85 hover:text-paper" : active ? "text-paper" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className={`absolute inset-0 -z-10 rounded-full ${light ? "bg-paper/15" : "bg-pine"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className={`hidden items-center gap-2 rounded-full py-2 pl-2 pr-4 text-sm font-medium transition sm:inline-flex ${
                light ? "bg-paper text-ink hover:bg-mint" : "bg-ink text-paper hover:bg-pine"
              }`}
            >
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-clay text-paper">
                <span className="absolute inset-0 animate-ping-slow rounded-full bg-clay" />
                <PhoneIcon className="relative h-3.5 w-3.5" />
              </span>
              {site.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition md:hidden ${
                light ? "border-paper/30 text-paper" : "border-ink/15 text-ink"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-[1.5px] w-5 bg-current transition ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-[1.5px] w-5 bg-current transition ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream px-5 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-ink/10 py-5 font-display text-3xl"
                  >
                    {item.label}
                    <span className="text-sm text-muted">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
              <a
                href={site.phoneHref}
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-ink py-4 font-medium text-paper"
              >
                <PhoneIcon className="h-4 w-4" /> Call {site.phoneDisplay}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* every page starts below the fixed bar; the home banner pulls itself up
          under it with -mt-[88px]. Kept independent of the pathname on purpose:
          on Vercel the prerendered shell can't rely on usePathname(). */}
      <div aria-hidden="true" className="h-[88px]" />
    </>
  );
}
