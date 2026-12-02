"use client";

import NextLink from "next/link";
import type { ComponentProps, FC } from "react";
import { useSectionJump } from "../../utils/hooks/section-jump";

/** A link to a home section that fades to it on the home page and navigates normally from anywhere else. */
export const SectionLink: FC<ComponentProps<typeof NextLink>> = ({ href, onClick, ...props }) => {
  const handleSectionJump = useSectionJump();

  return (
    <NextLink
      href={href}
      onClick={(event) => {
        onClick?.(event);
        handleSectionJump(event, typeof href === "string" ? href : "");
      }}
      {...props}
    />
  );
};
