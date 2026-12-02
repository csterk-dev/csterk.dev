import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box, Heading, Text } from "@chakra-ui/react";
import { PostList } from "../../components/home/PostList";
import { hasPublishedWriting, publishedWriting } from "../../content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on how I work, written up as I go.",
  alternates: { canonical: "/writing" }
};

/** Newest first. The route does not exist until a post is published. */
const WritingPage = () => {
  if (!hasPublishedWriting) notFound();

  const posts = [...publishedWriting].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Box
      maxW="1280px" mx="auto" px={{
        base: 4,
        md: 10,
        lg: 20 
      }}
      py={{
        base: 12,
        lg: 20 
      }}>
      <Heading
        as="h1" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "36px",
          lg: "60px" 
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
      <PostList posts={posts} />
    </Box>
  );
};

export default WritingPage;
