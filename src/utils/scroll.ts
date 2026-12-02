const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Jumps to a section by id (or the top of the page when `id` is null).
 * Where view transitions exist the page fades to the section, otherwise it scrolls smoothly. Reduced motion jumps instantly.
 * The landing position comes from the section's `scroll-margin-top`, so a link from another page lands in the same place.
 * `onJump` runs inside the transition, which is where a menu should close so it fades away with the page.
 * @returns false when the section is not on the page.
 */
export const scrollToSection = (id: string | null, onJump?: () => void): boolean => {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;

  const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)) : 0;
  const jump = () => {
    onJump?.();
    window.scrollTo({
      top,
      behavior: "instant"
    });
  };

  if (prefersReducedMotion()) {
    jump();
  } else if (typeof document.startViewTransition === "function") {
    document.startViewTransition(jump);
  } else {
    onJump?.();
    window.scrollTo({
      top,
      behavior: "smooth"
    });
  }

  window.history.replaceState(null, "", id ? `#${id}` : window.location.pathname);
  return true;
};
