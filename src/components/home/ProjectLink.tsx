"use client";

import { Box, type BoxProps } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { FC, MouseEvent } from "react";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { fadeNavigate } from "../atoms/PageFade";

type ProjectLinkProps = BoxProps & {
  /** Internal route or external URL. Without one the card renders as a plain block. */
  href?: string;
};

const isExternal = (href: string) => href.startsWith("http");

/** A whole project card as one link, or a plain block while there is nothing to link to. */
export const ProjectLink: FC<ProjectLinkProps> = ({ href, children, ...props }) => {
  const router = useRouter();
  if (!href) return <Box {...props}>{children}</Box>;

  // A plain click on an in-app card fades to the page. Modified clicks keep the browser's own behaviour (new tab, new window).
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isExternal(href) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fadeNavigate(() => router.push(href));
  };

  return (
    <Box
      className="proj group" color="inherit" display="block"
      asChild {...props}>
      <NextLink
        href={href} onClick={onClick} {...(isExternal(href) ? {
          rel: "noopener noreferrer",
          target: "_blank" 
        } : {})}>
        {children}
      </NextLink>
    </Box>
  );
};

/** The "Read the story" row at the foot of a card. Styled by the card's hover through `group`. */
export const GoLabel: FC<{ label: string; href: string; fontSize?: BoxProps["fontSize"]; }> = ({ label, href, fontSize = "16px" }) => (
  <Box
    _groupHover={{ color: "accent.primary" }}
    alignItems="center"
    as="span"
    color="text.secondary"
    display="inline-flex"
    fontSize={fontSize}
    fontWeight="medium"
    gap={2}
    minH={{
      base: "44px",
      lg: "auto" 
    }}
    transition="color 0.2s"
  >
    {label}
    {isExternal(href) ? <FiExternalLink aria-hidden="true" size={12} /> : <FiArrowRight aria-hidden="true" size={14} />}
  </Box>
);
