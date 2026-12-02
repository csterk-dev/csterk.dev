"use client";

import { Box, Button, CloseButton, Dialog, Flex, IconButton, IconButtonProps, Portal } from "@chakra-ui/react";
import NextImage from "next/image";
import NextLink from "next/link";
import { FC, useState } from "react";
import { flushSync } from "react-dom";
import { STERK_LABS_URLS } from "../../../../constants/site.config";
import { useSectionJump } from "../../../../utils/hooks/section-jump";
import { FiExternalLink } from "react-icons/fi";

type MobileLinksMenuProps = Omit<IconButtonProps, "children"> & {
  links: Pick<LinkItem, "key" | "label" | "href">[];
};

const MenuIcon = () => (
  <svg
    aria-hidden="true"
    height="22"
    viewBox="0 0 22 22"
    width="22"
  >
    <path
      d="M3 6H19M3 11H19M8 16H19"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.75"
    />
  </svg>
);

/** Full-screen menu sheet for phones. Closing happens inside the page fade when a link jumps to a section. */
export const MobileLinksMenu: FC<MobileLinksMenuProps> = ({ links, ...buttonProps }) => {
  const [open, setOpen] = useState(false);
  const handleSectionJump = useSectionJump();

  const handleLinkClick = (event: React.MouseEvent, href: string) => {
    // flushSync so the sheet is gone from the DOM by the time the view transition captures the new state.
    const handled = handleSectionJump(event, href, () => flushSync(() => setOpen(false)));
    if (!handled) setOpen(false);
  };

  return (
    <Dialog.Root
      motionPreset="none"
      open={open}
      placement="center"
      size="full"
      lazyMount
      unmountOnExit
      onOpenChange={(event) => setOpen(event.open)}
    >
      <Dialog.Trigger asChild>
        <IconButton
          aria-label="Open menu"
          color="brand.100"
          size="lg"
          variant="plain"
          {...buttonProps}
        >
          <MenuIcon />
        </IconButton>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Positioner>
          <Dialog.Content
            backdropFilter="blur(12px)"
            bg="surface.canvas/96"
            boxShadow="none"
          >
            <Dialog.Title srOnly>Menu</Dialog.Title>
            <Flex
              align="center"
              borderBottomWidth="1px"
              borderColor="surface.border"
              h="64px"
              justify="space-between"
              pl="4"
              pr="1.5"
            >
              <NextImage
                alt="csterk.dev"
                height={197}
                src="/static/images/csterk-dev-logo-white.png"
                style={{
                  height: 22,
                  width: "auto"
                }}
                width={1387}
              />
              <Dialog.CloseTrigger position="static" asChild>
                <CloseButton aria-label="Close menu" color="brand.100" size="lg" />
              </Dialog.CloseTrigger>
            </Flex>

            <Flex
              aria-label="Main" as="nav" direction="column"
              pt="6" px="4">
              {links.map((link) => (
                <Box
                  key={link.key}
                  _hover={{ color: "accent.primary" }}
                  alignItems="center"
                  borderBottomWidth="1px"
                  borderColor="surface.border"
                  color="text.primary"
                  display="flex"
                  fontFamily="heading"
                  fontSize="28px"
                  minH="56px"
                  asChild
                >
                  <NextLink href={link.href} onClick={(event) => handleLinkClick(event, link.href)}>
                    {link.label}
                  </NextLink>
                </Box>
              ))}
            </Flex>

            <Box pt="8" px="4">
              <Button size="lg" variant="primary" asChild>
                <NextLink href={STERK_LABS_URLS} rel="noopener noreferrer" target="_blank">
                  Sterk Labs
                  <FiExternalLink size={14} aria-hidden />
                </NextLink>
              </Button>
            </Box>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
