"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { menu } from "@/lib/content";
import { useCart } from "./CartContext";

/**
 * The cart, pinned to the bottom-right corner on a phone.
 *
 * On a small screen the bag in the nav is a 44px icon at the top of a long
 * page; after tapping Add halfway down the menu, nothing in reach says the
 * bowl went anywhere or how to check out. This appears with the first item,
 * shows the count and total, and opens the drawer. Hidden on large screens,
 * where the nav is always in view, and while the drawer itself is open.
 */
export function FloatingCart() {
  const { pricing, open, setOpen } = useCart();
  const reduce = useReducedMotion();
  const show = pricing.count > 0 && !open;

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`View cart, ${pricing.count} item${pricing.count === 1 ? "" : "s"}, ${menu.currency}${pricing.total}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          style={{
            bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
            right: "calc(1rem + env(safe-area-inset-right, 0px))",
          }}
          className="fixed z-50 flex items-center gap-2.5 rounded-full bg-ink-900 py-3 pl-4 pr-5 text-sm font-medium text-cream-50 shadow-[0_14px_34px_-12px_rgba(79,44,22,0.65)] lg:hidden"
        >
          <span className="relative">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path
                d="M3.2 4.2h1.9l1.9 8.4h7.6l1.7-6.2H6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8.3" cy="15.6" r="1.3" fill="currentColor" />
              <circle cx="14.2" cy="15.6" r="1.3" fill="currentColor" />
            </svg>
            <motion.span
              key={pricing.count}
              initial={reduce ? undefined : { scale: 0.4 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 18 }}
              className="absolute -right-2 -top-2 flex size-[1.15rem] items-center justify-center rounded-full bg-gold-600 text-[0.6rem] font-semibold text-white"
            >
              {pricing.count}
            </motion.span>
          </span>
          <span className="tabular-nums">
            {menu.currency}
            {pricing.total}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
