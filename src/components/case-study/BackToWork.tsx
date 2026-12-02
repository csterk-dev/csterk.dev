"use client";

import { Box } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { fadeNavigate } from "../atoms/PageFade";

/** Returns to the Work section on the home page, fading like the cards do. */
export const BackToWork = () => {
  const router = useRouter();
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fadeNavigate(() => router.push("/#work"));
  };

  return (
    <Box
      _hover={{ color: "accent.primary" }}
      alignItems="center"
      color="text.secondary"
      display="inline-flex"
      fontSize="15px"
      fontWeight="medium"
      gap={2}
      minH="44px"
      transition="color 0.2s"
      asChild
    >
      <NextLink href="/#work" onClick={onClick}>
        <FiArrowLeft aria-hidden="true" size={14} />
        Work
      </NextLink>
    </Box>
  );
};
