import { Box } from "@chakra-ui/react";
import { FC, ReactNode } from "react";
import { PageFade } from "../../atoms/PageFade";
import { Footer } from "./Footer";
import { HeaderNavbar } from "./HeaderNavbar";

type SiteLayoutProps = {
  children: ReactNode;
  navLinks: Pick<LinkItem, "key" | "label" | "href">[];
};

/** Keeps the header and footer consistent across pages. */
export const SiteLayout: FC<SiteLayoutProps> = ({ children, navLinks }) => (
  <Box position="relative">
    <PageFade />
    <HeaderNavbar links={navLinks} />

    <Box as="main" id="content">
      {children}
    </Box>

    <Footer />
  </Box>
);
