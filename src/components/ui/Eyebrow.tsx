import { Box, type BoxProps } from "@chakra-ui/react";
import type { FC } from "react";

/** The small uppercase label above a heading or a value. Muted unless a colour is passed. */
export const Eyebrow: FC<BoxProps> = ({ children, ...props }) => (
  <Box
    color="text.muted"
    fontSize={{
      base: "12px",
      lg: "13px"
    }}
    fontWeight="semibold"
    letterSpacing="0.08em"
    textTransform="uppercase"
    {...props}
  >
    {children}
  </Box>
);
