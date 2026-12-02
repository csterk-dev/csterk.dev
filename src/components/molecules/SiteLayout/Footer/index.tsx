import { Flex, HStack, Link, Stack, StackProps, Text, VStack } from "@chakra-ui/react";
import { FC } from "react";
import NextLink from "next/link";
import { SITE_NAV_ITEMS, SITE_SOCIAL_ITEMS, STERK_LABS_URLS } from "../../../../constants/site.config";
import { FooterLinksGroup } from "./LinksGroup";
import { Container } from "../../../atoms/Container";
import { projects as allProjects } from "@velite";


/** Icons are components, which cannot cross the server/client boundary. The links group only needs the label and href. */
const toPlainLinks = (items: LinkItem[]) => items.map(({ label, href }) => ({
  label,
  href
}));

export const Footer: FC<StackProps> = (props) => {

  return (
    <Stack
      alignItems="center"
      gap={8}
      pt={8}
      width="100%"
      {...props}
    >
      <Container w="100%">
        <Flex
          columnGap={4}
          flexWrap="wrap"
          justifyContent="space-evenly"
          maxW="8xl"
          mx="auto"
          rowGap={4}
          width="100%"
        >
          <VStack minW="200px">
            <Text
              color="text.primary"
              fontFamily="heading"
              fontSize="2xl"
              fontWeight="bold"
              textAlign="center"
            >
              Pages
            </Text>

            <FooterLinksGroup links={toPlainLinks(SITE_NAV_ITEMS)} />

            <Text
              fontSize="lg"
              fontWeight="semibold"
              my={2}
              textAlign="center"
            >
              Projects:
            </Text>

            <FooterLinksGroup
              links={allProjects.map((project) => ({
                key: project.slug,
                label: project.title,
                href: `/projects/${project.slug}`
              }))}
              w="100%"
            />
          </VStack>

          <VStack minW="200px">
            <Text
              color="text.primary"
              fontFamily="heading"
              fontSize="2xl"
              fontWeight="bold"
              textAlign="center"
            >
              Socials
            </Text>

            <FooterLinksGroup links={toPlainLinks(SITE_SOCIAL_ITEMS)} />

            <Text
              color="text.secondary"
              fontSize="sm"
              maxW="280px"
              mt={2}
              textAlign="center"
            >
              For client engagements, I work through
              {" "}
              <Link colorPalette="brand" variant="underline" asChild>
                <NextLink href={STERK_LABS_URLS} rel="noopener noreferrer" target="_blank">
                  Sterk Labs
                </NextLink>
              </Link>
              {" "}
              →
            </Text>
          </VStack>

        </Flex>
      </Container>


      <VStack gap={4} px={2} py={6}>
        <Text
          color="text.secondary"
          fontFamily="heading"
          fontSize={{
            base: "lg",
            md: "xl"
          }}
          textAlign="center"
        >
          Let's build something that delights.
        </Text>
        <HStack color="text.muted" fontSize="sm">
          © 2026 Chris Sterkenburg. All Rights Reserved
        </HStack>
      </VStack>
    </Stack>
  );
}