"use client";

import { useEffect, type RefObject } from "react";
export { makeSpring } from "@/lib/spring";

/**
 * Toggles `data-in="true"` once when `ref` enters the viewport (or is already
 * scrolled past) and stops observing so it never replays.
 */
export function useDownwardReveal(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "0px 0px -14% 0px",
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.in = "true";
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
            el.dataset.in = "true";
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold: 0 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
}
