"use client";

import { Box, Button, Flex, HStack } from "@chakra-ui/react";
import NextImage from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { STERK_LABS_URLS } from "../../../../constants/site.config";
import { useSectionJump } from "../../../../utils/hooks/section-jump";
import { FiExternalLink } from "react-icons/fi";
import { MobileLinksMenu } from "./MobileLinksMenu";

export const HEADER_MIN_HEIGHT = 64;

type HeaderNavbarProps = {
  links: Pick<LinkItem, "key" | "label" | "href">[];
};

/**
 * On the home page the header stays hidden until the hero has scrolled under it.
 * On every other page it is always shown.
 */
export const HeaderNavbar: FC<HeaderNavbarProps> = ({ links }) => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const handleSectionJump = useSectionJump();
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("hero");
    if (!hero) {
      setIsPastHero(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: `-${HEADER_MIN_HEIGHT}px 0px 0px 0px` }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  const isHidden = isHome && !isPastHero;

  return (
    <Flex
      align="center"
      as="header"
      backdropFilter="blur(12px)"
      bg="surface.canvas/40"
      borderBottomWidth="1px"
      borderColor="surface.border"
      css={{
        transition: "opacity .25s ease, transform .25s ease, visibility .25s",
        "&[data-hidden]": {
          opacity: 0,
          transform: "translateY(-100%)",
          visibility: "hidden"
        },
        "@media (prefers-reduced-motion: reduce)": { transition: "none" }
      }}
      data-hidden={isHidden || undefined}
      h={`${HEADER_MIN_HEIGHT}px`}
      justify="space-between"
      left={0}
      position={isHome ? "fixed" : "sticky"}
      px={{
        base: "4",
        md: "20"
      }}
      right={0}
      top={0}
      zIndex="sticky"
    >
      <NextLink
        aria-label="csterk.dev home"
        href="/"
        style={{
          display: "flex",
          alignItems: "center"
        }}
        onClick={(event) => handleSectionJump(event, "/")}
      >
        <Box
          h={{
            base: "22px",
            md: "26px"
          }}
          asChild
        >
          <NextImage
            alt="csterk.dev"
            height={197}
            src="/static/images/csterk-dev-logo-white.png"
            style={{ width: "auto" }}
            width={1387}
            priority
          />
        </Box>
      </NextLink>

      <HStack
        aria-label="Main" as="nav" gap="8"
        hideBelow="md">
        {links.map((link) => (
          <Box
            key={link.key}
            _hover={{ color: "accent.secondary" }}
            color="text.secondary"
            transition="color .15s"
            asChild
          >
            <NextLink href={link.href} onClick={(event) => handleSectionJump(event, link.href)}>
              {link.label}
            </NextLink>
          </Box>
        ))}
        <Button variant="primary" asChild>
          <NextLink href={STERK_LABS_URLS} rel="noopener noreferrer" target="_blank">
            Sterk Labs
            <FiExternalLink size={14} aria-hidden />
          </NextLink>
        </Button>
      </HStack>

      <MobileLinksMenu hideFrom="md" links={links} />
    </Flex>
  );
};
