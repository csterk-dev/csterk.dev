import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { HERO_WORDS } from "./content";
import { HeroTraces } from "./HeroTraces";
import { HeroWords } from "./HeroWords";
import { SectionLink } from "./SectionLink";

/** Section 1. Its id is what the header watches to know when to appear. */
export const Hero = () => (
  <Box
    alignItems="center"
    as="section"
    display="flex"
    h="100svh"
    id="hero"
    justifyContent="center"
    minH="640px"
    overflow="hidden"
    position="relative"
  >
    <HeroTraces />

    <Box
      alignItems="center"
      display="flex"
      flexDirection="column"
      position="relative"
      px={4}
      textAlign="center"
    >
      <Box
        alignItems="center" className="hero-rise" display="flex"
        flexDirection="column" gap={{
          base: "10px",
          md: 2 
        }} style={{ animationDelay: "1s" }}>
        <Heading
          as="h1"
          color="text.primary"
          fontFamily="heading"
          fontSize={{
            base: "48px",
            md: "96px" 
          }}
          fontWeight="normal"
          letterSpacing={{ md: "-0.01em" }}
          lineHeight={{
            base: 1.05,
            md: 1.1 
          }}
        >
          <Box
            as="span" display={{
              base: "block",
              md: "inline" 
            }}>
            Chris
          </Box>
          {" "}
          Sterkenburg
        </Heading>
        <Text
          color="text.secondary" fontSize={{
            base: "14px",
            md: "20px" 
          }} fontWeight="light"
          lineHeight={1.5}>
          Product designer and
          {" "}
          <Box as="br" hideFrom="md" />
          lead front-end developer
        </Text>
      </Box>

      <Text
        alignItems="center"
        className="hero-rise"
        color="text.secondary"
        display="flex"
        fontSize={{
          base: "18px",
          md: "30px" 
        }}
        gap={{
          base: "5px",
          md: "10px" 
        }}
        lineHeight={1.4}
        mt={{
          base: 6,
          md: 8 
        }}
        style={{ animationDelay: "1.5s" }}
        whiteSpace="nowrap"
      >
        Designing software that
        <HeroWords words={HERO_WORDS} />
      </Text>

      <Button
        className="hero-rise" minH="44px" mt={{
          base: 7,
          md: 10 
        }}
        style={{ animationDelay: "2s" }} variant="secondary" asChild>
        <SectionLink href="/#statement">Learn more</SectionLink>
      </Button>
    </Box>
  </Box>
);
