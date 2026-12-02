import { Avatar, Box, Heading, HStack, Text } from "@chakra-ui/react";
import type { FC } from "react";
import { Tag } from "../ui/Tag";
import { BackToWork } from "./BackToWork";

const AVATAR_SRC = "/static/images/chris-avatar-teal.png";

type CaseStudyHeroProps = {
  /** The project's name. Shown as a label above the headline when a headline is set, otherwise it is the headline. */
  title: string;
  headline?: string;
  standfirst?: string;
  tags: string[];
  readingTimeMinutes: number;
};

/** The top of a case study: back link, headline, one-line standfirst and tags. */
export const CaseStudyHero: FC<CaseStudyHeroProps> = ({ title, headline, standfirst, tags, readingTimeMinutes }) => (
  <Box
    as="header" maxWidth="2xl" mt={4}
    mx="auto">
    <BackToWork />
    <Box mt={{
      base: 6,
      md: 10
    }}>
      {headline ? (
        <Text
          color="accent.primary"
          fontFamily="heading"
          fontSize="lg"
          mb={3}
        >
          {title}
        </Text>
      ) : null}
      <Heading
        as="h1"
        color="text.primary"
        fontFamily="heading"
        fontSize={{
          base: "32px",
          md: "44px"
        }}
        fontWeight="normal"
        lineHeight={1.15}
      >
        {headline ?? title}
      </Heading>
      {standfirst ? (
        <Text
          color="text.secondary"
          fontSize={{
            base: "18px",
            md: "20px"
          }}
          lineHeight={1.6}
          mt={5}
        >
          {standfirst}
        </Text>
      ) : null}
      <Box
        display="flex" flexWrap="wrap" gap={2}
        mt={6}>
        {tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
      </Box>
      <HStack
        color="text.secondary" fontSize="sm" gap={3}
        mt={5}>
        <Avatar.Root size="xs">
          <Avatar.Fallback name="Chris" />
          <Avatar.Image src={AVATAR_SRC} />
        </Avatar.Root>
        <span>
          {readingTimeMinutes}
          {" "}
          min read
        </span>
      </HStack>
    </Box>
  </Box>
);
