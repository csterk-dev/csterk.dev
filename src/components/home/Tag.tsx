import { Box } from "@chakra-ui/react";
import type { FC, ReactNode } from "react";

/** A small outlined pill for a project's tags and a post's draft state. */
export const Tag: FC<{ children: ReactNode; }> = ({ children }) => (
  <Box
    alignItems="center"
    as="span"
    background="rgba(228, 232, 238, 0.04)"
    borderColor="surface.border"
    borderRadius="full"
    borderWidth="1px"
    color="text.secondary"
    display="inline-flex"
    fontSize="13px"
    fontWeight="medium"
    lineHeight={1.4}
    px="10px"
    py="4px"
    whiteSpace="nowrap"
  >
    {children}
  </Box>
);
