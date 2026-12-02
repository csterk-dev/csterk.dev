import { Box, Heading, Text } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";
import { ProjectImage } from "../atoms/ProjectImage";

/** The 40-word version for a skimmer, set apart under the hero. MDX wraps the children in paragraphs, so the box is a div. */
export const Summary: FC<{ children: ReactNode; }> = ({ children }) => (
  <Box
    bg="surface.raised"
    borderInlineStartColor="accent.primary"
    borderInlineStartWidth="3px"
    borderRadius="md"
    my={8}
    px={{
      base: 5,
      md: 6
    }}
    py={5}
  >
    <Text
      color="accent.primary"
      fontSize="12px"
      fontWeight="semibold"
      letterSpacing="0.08em"
      textTransform="uppercase"
    >
      The short version
    </Text>
    <Box
      color="text.primary"
      css={{ "& > p": { marginTop: 2 } }}
      fontSize={{
        base: "17px",
        md: "19px"
      }}
      lineHeight={1.55}
    >
      {children}
    </Box>
  </Box>
);

type Fact = { label: string; value: string; };

/** A band of labelled facts: role, team, timeline, stack, status. */
export const Facts: FC<{ items: Fact[]; }> = ({ items }) => (
  <Box
    as="dl"
    borderBlockColor="surface.border"
    borderBlockWidth="1px"
    display="grid"
    gap={6}
    gridTemplateColumns={{
      base: "repeat(2, minmax(0, 1fr))",
      md: "repeat(3, minmax(0, 1fr))"
    }}
    my={10}
    py={6}
  >
    {items.map(({ label, value }) => (
      <Box key={label}>
        <Box
          as="dt"
          color="text.secondary"
          fontSize="12px"
          fontWeight="semibold"
          letterSpacing="0.08em"
          textTransform="uppercase"
        >
          {label}
        </Box>
        <Box
          as="dd" color="text.primary" fontSize="15px"
          lineHeight={1.5} mt={1}>
          {value}
        </Box>
      </Box>
    ))}
  </Box>
);

/** Wraps `Decision`s and numbers them. */
export const Decisions: FC<{ children: ReactNode; }> = ({ children }) => (
  <Box css={{ counterReset: "decision" }} my={8}>
    {children}
  </Box>
);

type DecisionProps = {
  title: string;
  children: ReactNode;
  /** Image under `public/`, shown under the text with its alt text as the caption. */
  image?: string;
  alt?: string;
};

/** One design decision: the decision and its reason, then an image. */
export const Decision: FC<DecisionProps> = ({ title, children, image, alt }) => (
  <Box
    as="section"
    borderTopColor="surface.border"
    borderTopWidth="1px"
    py={{
      base: 8,
      md: 10
    }}
  >
    <Text
      color="accent.primary"
      css={{
        counterIncrement: "decision",
        "&::before": { content: "counter(decision, decimal-leading-zero)" }
      }}
      fontFamily="heading"
      fontSize="lg"
    />
    <Heading
      as="h3"
      color="text.primary"
      fontFamily="heading"
      fontSize={{
        base: "24px",
        md: "30px"
      }}
      fontWeight="normal"
      lineHeight={1.2}
      mt={2}
      textWrap="balance"
    >
      {title}
    </Heading>
    <Box css={{ "& > p:first-of-type": { marginTop: 4 } }}>{children}</Box>
    {image ? <ProjectImage alt={alt} showAlt={Boolean(alt)} src={image} /> : null}
  </Box>
);

/** One honest line about what the visitor is looking at, set small under the study. MDX wraps the children in a paragraph, so the box is a div. */
export const Disclaimer: FC<{ children: ReactNode; }> = ({ children }) => (
  <Box
    color="text.muted" css={{ "& > p": { marginTop: 0 } }} fontSize="sm"
    mt={12}>
    {children}
  </Box>
);
