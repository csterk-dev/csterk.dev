import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { FC } from "react";
import { SITE_CONTACT_EMAIL, SOCIALS_GITHUB_URL, SOCIALS_LINKEDIN_URL, STERK_LABS_URLS } from "../../../../constants/site.config";
import { FiExternalLink } from "react-icons/fi";

const FOOTER_LINKS = [
  {
    label: "LinkedIn",
    href: SOCIALS_LINKEDIN_URL
  },
  {
    label: "GitHub",
    href: SOCIALS_GITHUB_URL
  },
  {
    label: "Sterk Labs",
    href: STERK_LABS_URLS
  }
];

const linkStyles = {
  alignItems: "center",
  color: "text.muted",
  gap: "1.5",
  minH: {
    base: "44px",
    md: "auto"
  },
  transition: "color .2s",
  _hover: {
    color: "accent.primary",
    textDecoration: "none"
  }
} as const;

export const Footer: FC = () => (
  <Box
    as="footer"
    borderColor="surface.border"
    borderTopWidth="1px"
    px={{
      base: "4",
      md: "20"
    }}
    py={{
      base: "6",
      md: "8"
    }}
  >
    <Flex
      align={{
        base: "stretch",
        md: "center"
      }}
      direction={{
        base: "column",
        md: "row"
      }}
      fontSize={{
        base: "15px",
        md: "sm"
      }}
      gap={{
        base: "0",
        md: "10"
      }}
      justify="space-between"
      lineHeight="1.5"
      maxW="1280px"
      mx="auto"
    >
      <Text
        color="text.muted" display={{
          base: "none",
          md: "block" 
        }}>
        © 
        {" "}
        {new Date().getFullYear()}
        {" "}
        Chris Sterkenburg
      </Text>

      <Flex
        align={{
          base: "stretch",
          md: "center"
        }}
        aria-label="Footer"
        as="nav"
        direction={{
          base: "column",
          md: "row"
        }}
        gap={{
          base: "0",
          md: "7"
        }}
      >
        <Link display="flex" href={`mailto:${SITE_CONTACT_EMAIL}`} {...linkStyles}>
          {SITE_CONTACT_EMAIL}
        </Link>
        {FOOTER_LINKS.map((link) => (
          <Link
            key={link.label}
            display="flex"
            href={link.href}
            rel="noopener noreferrer"
            target="_blank"
            {...linkStyles}
          >
            {link.label}
            <FiExternalLink size={12} aria-hidden />
          </Link>
        ))}
      </Flex>

      <Text
        color="text.muted"
        display={{
          base: "block",
          md: "none"
        }}
        fontSize="sm"
        mt="5"
      >
        © 
        {" "}
        {new Date().getFullYear()}
        {" "}
        Chris Sterkenburg
      </Text>
    </Flex>
  </Box>
);
