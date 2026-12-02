"use client";

import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import type { OutlineItem } from "../../utils/slug";
import { Eyebrow } from "../ui/Eyebrow";

/** Fixed header height plus a little air: a heading counts as current once it passes this line. */
const ACTIVE_LINE = 120;

/** "On this page": the study's section headings as links, with the current one marked as you scroll. Wide screens only. */
export const Outline = ({ items }: { items: OutlineItem[]; }) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const update = () => {
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= ACTIVE_LINE);
      setActive((passed[passed.length - 1] ?? items[0])?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <Box
      aria-label="On this page"
      as="nav"
      hideBelow="xl"
      position="sticky"
      pt={8}
      style={{ top: "96px" }}
    >
      <Eyebrow fontWeight="bold" mb={3}>On this page</Eyebrow>
      <Box
        as="ul"
        borderInlineStartColor="surface.border"
        borderInlineStartWidth="1px"
        listStyleType="none"
        m={0}
        p={0}
      >
        {items.map(({ id, text }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <Box
                _hover={{ color: "text.primary" }}
                color={isActive ? "text.primary" : "text.muted"}
                display="block"
                fontSize="14px"
                lineHeight={1.4}
                marginInlineStart="-1px"
                paddingInlineStart={4}
                py={1.5}
                style={{ borderInlineStart: `2px solid ${isActive ? "var(--chakra-colors-accent-primary)" : "transparent"}` }}
                transition="color 0.2s"
                asChild
              >
                <a aria-current={isActive ? "location" : undefined} href={`#${id}`}>{text}</a>
              </Box>
            </li>
          );
        })}
      </Box>
    </Box>
  );
};
