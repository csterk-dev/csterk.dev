import { usePathname } from "next/navigation";
import { type MouseEvent, useCallback } from "react";
import { scrollToSection } from "../scroll";

/**
 * Returns a click handler for links to home sections (`/#work`) or the home page (`/`).
 * On the home page it jumps to the section in place. On other pages it does nothing, so Next navigates normally.
 * @returns a function that reports whether it handled the click.
 */
export const useSectionJump = () => {
  const pathname = usePathname();

  return useCallback((event: MouseEvent, href: string, onJump?: () => void): boolean => {
    if (pathname !== "/" || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return false;

    const [path, hash] = href.split("#");
    if (path !== "/" && path !== "") return false;

    if (!scrollToSection(hash || null, onJump)) return false;
    event.preventDefault();
    return true;
  }, [pathname]);
};
