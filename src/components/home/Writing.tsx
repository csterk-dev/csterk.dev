import { Box, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { PostList, type PostSummary } from "./PostList";

/** Section 8: the latest posts. The page renders it only when a post is published. */
export const Writing = ({ posts }: { posts: PostSummary[]; }) => (
  <Box
    as="section"
    id="writing"
    pb={{
      base: "96px",
      lg: "160px" 
    }}
    position="relative"
    px={{
      base: 4,
      md: 10,
      lg: 20 
    }}
    scrollMarginTop={{
      base: "88px",
      md: "96px"
    }}
  >
    <Box maxW="1280px" mx="auto">
      <Box
        alignItems="flex-end" display="flex" gap={10}
        justifyContent="space-between">
        <Box>
          <Heading
            as="h2" color="text.primary" fontFamily="heading"
            fontSize={{
              base: "32px",
              lg: "48px" 
            }} fontWeight="normal" lineHeight={1.2}>
            Writing
          </Heading>
          <Text
            color="text.secondary" fontSize={{
              base: "17px",
              lg: "18px" 
            }} lineHeight={1.6}
            mt={{
              base: 4,
              lg: 5 
            }}>
            Notes on how I work, written up as I go.
          </Text>
        </Box>
        <Box
          _hover={{ color: "accent.primary" }}
          alignItems="center"
          color="text.secondary"
          display={{
            base: "none",
            lg: "inline-flex" 
          }}
          fontSize="16px"
          fontWeight="medium"
          gap={2}
          pb="4px"
          transition="color 0.2s"
          asChild
        >
          <NextLink href="/writing">
            All writing
            <FiArrowRight aria-hidden="true" size={14} />
          </NextLink>
        </Box>
      </Box>

      <PostList posts={posts} />

      <Box
        _hover={{ color: "accent.primary" }}
        alignItems="center"
        color="text.secondary"
        display={{
          base: "inline-flex",
          lg: "none" 
        }}
        fontSize="16px"
        fontWeight="medium"
        gap={2}
        minH="44px"
        mt={4}
        transition="color 0.2s"
        asChild
      >
        <NextLink href="/writing">
          All writing
          <FiArrowRight aria-hidden="true" size={14} />
        </NextLink>
      </Box>
    </Box>
  </Box>
);
