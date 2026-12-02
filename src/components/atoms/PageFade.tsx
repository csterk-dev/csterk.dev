"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let settle: (() => void) | null = null;

/**
 * Runs an in-app navigation inside a view transition so the old page fades into the new one.
 * The transition holds until the new route has rendered (see `PageFade`), with a timeout so a slow route cannot freeze the page.
 * Browsers without view transitions, and reduced motion, navigate normally.
 */
export const fadeNavigate = (navigate: () => void) => {
  const canFade = typeof document.startViewTransition === "function"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canFade) {
    navigate();
    return;
  }

  document.startViewTransition(() => new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer);
      settle = null;
      resolve();
    };
    const timer = setTimeout(done, 1500);
    settle = done;
    navigate();
  }));
};

/** Mounted once in the layout: releases a pending `fadeNavigate` once the new route's DOM is committed. */
export const PageFade = () => {
  const pathname = usePathname();
  useEffect(() => {
    settle?.();
  }, [pathname]);
  return null;
};
