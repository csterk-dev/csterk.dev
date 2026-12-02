import { Box } from "@chakra-ui/react";
import dayjs from "dayjs";
import NextLink from "next/link";
import type { FC } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Tag } from "../ui/Tag";

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
};

const PostMeta: FC<{ post: PostSummary; }> = ({ post }) => (
  post.draft ?
    <Tag>Draft</Tag> :
    <Box as="span" color="text.muted" fontSize="14px">{dayjs(post.date).format("D MMM YYYY")}</Box>
);

/** Newest first. Each row is one link: date or Draft tag, title, one-line summary. */
export const PostList: FC<{ posts: PostSummary[]; }> = ({ posts }) => (
  <Box
    as="ul"
    borderColor="surface.border"
    borderTopWidth="1px"
    className="posts"
    listStyleType="none"
    m={0}
    mt={{
      base: 8,
      lg: 14 
    }}
    p={0}
  >
    {posts.map(post => (
      <li key={post.slug}>
        <Box
          alignItems="start"
          borderBottomWidth="1px"
          borderColor="surface.border"
          className="group"
          color="inherit"
          data-reveal=""
          display="grid"
          gap={{
            base: 4,
            lg: 10 
          }}
          gridTemplateColumns={{
            base: "minmax(0, 1fr) auto",
            lg: "160px minmax(0, 1fr) auto" 
          }}
          py={{
            base: 6,
            lg: 9 
          }}
          asChild
        >
          <NextLink href={`/writing/${post.slug}`}>
            <Box hideBelow="lg" pt="3px">
              <PostMeta post={post} />
            </Box>
            <Box as="span">
              <Box hideFrom="lg" mb="14px">
                <PostMeta post={post} />
              </Box>
              <Box
                _groupHover={{ color: "accent.primary" }}
                as="span"
                color="text.primary"
                display="block"
                fontSize={{
                  base: "20px",
                  lg: "24px" 
                }}
                fontWeight="medium"
                lineHeight={1.35}
                transition="color 0.2s"
              >
                {post.title}
              </Box>
              <Box
                as="span" color="text.muted" display="block"
                fontSize={{
                  base: "15px",
                  lg: "16px" 
                }} lineHeight={1.6} maxW="48em"
                mt={2}>
                {post.description}
              </Box>
            </Box>
            <Box
              _groupHover={{
                color: "accent.primary",
                transform: "translateX(4px)"
              }}
              as="span"
              color="text.muted"
              pt={{
                base: "4px",
                lg: "9px" 
              }}
              transition="color 0.2s, transform 0.2s"
            >
              <FiArrowRight aria-hidden="true" size={18} />
            </Box>
          </NextLink>
        </Box>
      </li>
    ))}
  </Box>
);
