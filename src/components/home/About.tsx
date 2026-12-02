import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import NextImage from "next/image";
import { ABOUT_CREDENTIALS, ABOUT_PARAGRAPHS, PANEL_BG } from "./content";

/** Section 6: the story and credentials, with the portrait beside them on desktop and after them on mobile. */
export const About = () => (
  <Box
    as="section"
    id="about"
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
    <Grid
      alignItems="start"
      gap={{
        base: 12,
        lg: 24 
      }}
      gridTemplateColumns={{ lg: "minmax(0, 5fr) minmax(0, 7fr)" }}
      maxW="1280px"
      mx="auto"
    >
      <Box
        maxW={{
          base: "480px",
          lg: "none" 
        }}
        order={{
          base: 2,
          lg: 0
        }}
        pb={{
          base: "14px",
          lg: 5 
        }}
        position={{
          base: "relative",
          lg: "sticky"
        }}
        pr={{
          base: "14px",
          lg: 5 
        }}
        top={{ lg: "104px" }}
      >
        <Box
          aria-hidden="true"
          borderColor="brand.700"
          borderRadius="12px"
          borderWidth="1px"
          bottom={0}
          left={{
            base: "14px",
            lg: 5 
          }}
          position="absolute"
          right={0}
          top={{
            base: "14px",
            lg: 5 
          }}
        />
        <Box
          aspectRatio={{
            base: "4 / 5",
            lg: "auto" 
          }}
          background={PANEL_BG}
          borderRadius="12px"
          boxShadow="0 0 4px rgba(46, 211, 196, 0.35)"
          overflow="hidden"
          position="relative"
        >
          <NextImage
            alt="Chris holding a pair of drumsticks"
            height={1600}
            sizes="(min-width: 1024px) 480px, 90vw"
            src="/static/images/chris-drumsticks.png"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 0"
            }}
            width={1256}
          />
        </Box>
      </Box>

      <Box
        order={{
          base: 1,
          lg: 0
        }}
        pt={{ lg: 2 }}
      >
        <Heading
          as="h2" color="text.primary" fontFamily="heading"
          fontSize={{
            base: "32px",
            lg: "48px" 
          }} fontWeight="normal" lineHeight={1.2}>
          About me
        </Heading>
        {ABOUT_PARAGRAPHS.map((paragraph, index) => (
          <Text
            key={paragraph}
            color="text.secondary"
            fontSize={{
              base: "17px",
              lg: "18px" 
            }}
            lineHeight={1.7}
            mt={index === 0 ? {
              base: 6,
              lg: 7 
            } : {
              base: 5,
              lg: 6 
            }}
          >
            {paragraph}
          </Text>
        ))}

        <Box
          as="ul"
          borderColor="surface.border"
          borderTopWidth="1px"
          display="grid"
          fontSize="14px"
          gap={{
            base: 6,
            lg: "28px 40px" 
          }}
          gridTemplateColumns={{ lg: "repeat(2, minmax(0, 1fr))" }}
          lineHeight={1.5}
          listStyleType="none"
          m={0}
          mt={10}
          p={0}
          pt={7}
        >
          {ABOUT_CREDENTIALS.map(credential => (
            <Box
              key={credential.title} as="li" display="flex"
              flexDirection="column" gap="2px">
              <Box
                as="span" color="text.muted" fontSize="14px"
                fontWeight="semibold" letterSpacing="0.04em" mb="4px">
                {credential.year}
              </Box>
              <Box as="span" color="text.secondary">{credential.title}</Box>
              <Box as="span" color="text.muted">{credential.issuer}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Grid>
  </Box>
);
