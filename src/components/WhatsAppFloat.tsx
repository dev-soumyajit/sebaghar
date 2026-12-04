"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WhatsAppIcon, PhoneIcon } from "./Icons";
import { site, whatsappLink } from "@/lib/site";

/** Floating WhatsApp button (all screens) + a call/WhatsApp bar on small screens. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 900);
    // the nudge appears once, after the visitor has scrolled past the first screen
    let t2: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.8) return;
      window.removeEventListener("scroll", onScroll);
      setBubble(true);
      t2 = setTimeout(() => setBubble(false), 9000);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t1);
      if (t2) clearTimeout(t2);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-7 right-7 z-50 hidden items-end gap-3 md:flex"
          >
            <AnimatePresence>
              {bubble && (
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="mb-2 hidden max-w-[220px] rounded-2xl rounded-br-sm bg-paper px-4 py-3 text-sm leading-snug shadow-[0_12px_30px_-10px_rgba(19,48,43,0.35)] sm:block"
                >
                  <button
                    type="button"
                    onClick={() => setBubble(false)}
                    className="float-right -mr-1 -mt-1 ml-2 text-muted"
                    aria-label="Dismiss"
                  >
                    ×
                  </button>
                  Need a nurse or attendant? Message us — we reply day and night.
                </motion.div>
              )}
            </AnimatePresence>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_14px_30px_-8px_rgba(31,168,85,0.7)] transition hover:scale-105"
            >
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-whatsapp" />
              <WhatsAppIcon className="relative h-7 w-7" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-ink/10 bg-ink/10 md:hidden">
        <a
          href={site.phoneHref}
          className="flex items-center justify-center gap-2 bg-ink py-4 text-sm font-medium text-paper"
        >
          <PhoneIcon className="h-4 w-4" /> Call now
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-whatsapp py-4 text-sm font-medium text-white"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
