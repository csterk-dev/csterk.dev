"use client";

import { Grid, type GridProps } from "@chakra-ui/react";
import { type FC, useEffect, useRef } from "react";

/**
 * The card grid. Each card's border glow follows the cursor wherever it is on the page, so it brightens
 * as cards scroll toward a stationary cursor. Positions are recomputed on pointer move and on scroll from the
 * last known pointer position. The full glow (`data-on`) applies while the cursor is over the grid.
 */
export const HelpGrid: FC<GridProps> = (props) => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let pointer: { x: number; y: number; } | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!pointer) return;
      const bounds = grid.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

      grid.querySelectorAll<HTMLElement>("[data-glow]").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--gx", `${pointer!.x - rect.left}px`);
        card.style.setProperty("--gy", `${pointer!.y - rect.top}px`);
      });

      const inside = pointer.x >= bounds.left && pointer.x <= bounds.right && pointer.y >= bounds.top && pointer.y <= bounds.bottom;
      if (inside !== grid.hasAttribute("data-on")) grid.toggleAttribute("data-on", inside);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer = {
        x: event.clientX,
        y: event.clientY
      };
      schedule();
    };

    const handlePointerLeave = () => {
      pointer = null;
      grid.removeAttribute("data-on");
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return <Grid className="helps" ref={gridRef} {...props} />;
};
