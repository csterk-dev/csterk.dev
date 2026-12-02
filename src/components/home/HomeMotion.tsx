"use client";

import { useEffect } from "react";

/** `offset` is how far (px) a trigger must be above the bottom edge of the viewport before its target animates in. */
const TRIGGERS = [
  {
    selector: ".steps",
    target: ".steps",
    offset: 260
  },
  {
    selector: ".helps [data-trigger]",
    target: ".helps",
    offset: 120
  }
];

/**
 * Flags a section `data-in` once its trigger is far enough up the screen, which starts its entrance (see home.css).
 * The entrance states only apply after `data-motion` is set, so the page is complete without JavaScript.
 * Elements marked `data-reveal` flag once half of them is on screen. A trigger already above the viewport (a jump straight to a later section) counts as reached.
 */
export const HomeMotion = () => {
  useEffect(() => {
    document.documentElement.setAttribute("data-motion", "");
    let pending = TRIGGERS;

    const check = () => {
      pending = pending.filter(({ selector, target, offset }) => {
        const trigger = document.querySelector(selector);
        const el = document.querySelector(target);
        if (!trigger || !el) return false;
        if (trigger.getBoundingClientRect().top >= window.innerHeight - offset) return true;
        el.setAttribute("data-in", "");
        return false;
      });

      // Everything else flags once half of it is on screen.
      const unrevealed = document.querySelectorAll("[data-reveal]:not([data-in])");
      unrevealed.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top + rect.height * 0.5 < window.innerHeight) el.setAttribute("data-in", "");
      });

      if (pending.length === 0 && document.querySelector("[data-reveal]:not([data-in])") === null) window.removeEventListener("scroll", check);
    };

    check();
    window.addEventListener("scroll", check, { passive: true });

    return () => {
      window.removeEventListener("scroll", check);
      document.documentElement.removeAttribute("data-motion");
    };
  }, []);

  return null;
};
