import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { SITE_CONTACT_EMAIL } from "../../constants/site.config";

/** The close of every case study: a solid teal panel with the same invitation as the home Contact section. */
export const ContactBanner = () => (
  <Box
    background="radial-gradient(ellipse 70% 90% at 100% 0%, rgba(46, 211, 196, 0.22) 0%, transparent 65%), var(--chakra-colors-brand-700)"
    borderRadius="xl"
    mt={10}
    px={{
      base: 6,
      md: 12
    }}
    py={{
      base: 10,
      md: 14
    }}
    textAlign="center"
  >
    <Heading
      as="h2"
      color="white"
      fontFamily="heading"
      fontSize={{
        base: "30px",
        md: "40px"
      }}
      fontWeight="normal"
      lineHeight={1.2}
    >
      Let's have a chat
    </Heading>
    <Text
      color="white"
      fontSize={{
        base: "17px",
        md: "18px"
      }}
      lineHeight={1.7}
      mt={4}
    >
      If you'd like to talk through an idea for a flow, or anything you've seen here, I'd love to grab a coffee and hear more from you.
    </Text>
    <Button
      _hover={{
        bg: "white",
        color: "brand.700",
        boxShadow: "none"
      }}
      borderColor="white"
      borderWidth="2px"
      color="white"
      fontSize="18px"
      h="auto"
      mt={8}
      px={9}
      py={3.5}
      variant="tertiary"
      asChild
    >
      <a href={`mailto:${SITE_CONTACT_EMAIL}`}>Get in touch</a>
    </Button>
  </Box>
);
