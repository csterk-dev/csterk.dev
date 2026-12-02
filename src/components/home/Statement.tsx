import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import NextImage from "next/image";
import { HOME_FACTS, PANEL_BG } from "./content";

/** Section 2: the one-line pitch, the portrait, and three facts. */
export const Statement = () => (
  <Box
    as="section"
    id="statement"
    pb={{
      base: "96px",
      lg: "160px" 
    }}
    position="relative"
    pt={{
      base: "72px",
      lg: "96px"
    }}
    px={{
      base: 4,
      md: 10,
      lg: 20 
    }}
    scrollMarginTop={{
      base: "calc(88px - 72px)",
      md: "calc(96px - 72px)",
      lg: "calc(96px - 96px)"
    }}
  >
    <Box maxW="1280px" mx="auto">
      <Grid alignItems="end" columnGap={16} templateColumns={{ lg: "minmax(0, 7fr) minmax(0, 5fr)" }}>
        <Box pb={{ lg: "72px" }}>
          <Heading
            as="h2" color="text.primary" fontFamily="heading"
            fontSize={{
              base: "36px",
              lg: "60px" 
            }} fontWeight="normal" lineHeight={1.2}>
            Software that works with
            {" "}
            <Box as="span" color="accent.primary">your team</Box>
            .
          </Heading>
          <Text
            color="text.secondary" fontSize={{
              base: "17px",
              lg: "20px" 
            }} lineHeight={1.6}
            maxW="34em" mt={{
              base: 5,
              lg: 6 
            }} textWrap="pretty">
            I'm Chris, a product designer and
            {" "}
            <Box as="span" whiteSpace="nowrap">front-end</Box>
            {" "}
            developer based on the Gold&nbsp;Coast.
            {" "}
            I get to know your team's day-to-day work and the problems you face, then design the software and build its front end.
          </Text>
        </Box>

        <Box
          alignItems="flex-end"
          display="flex"
          h={{
            base: "400px",
            lg: "520px" 
          }}
          justifyContent="center"
          mt={{
            base: 10,
            lg: 0 
          }}
          position="relative"
        >
          <Box
            aria-hidden="true"
            background={PANEL_BG}
            borderRadius="12px"
            bottom={0}
            boxShadow="0 0 4px rgba(46, 211, 196, 0.35)"
            h="78%"
            left={{
              base: 0,
              lg: "6%" 
            }}
            position="absolute"
            right={{
              base: 0,
              lg: "6%" 
            }}
          />
          <NextImage
            alt="Chris Sterkenburg, arms folded, smiling"
            height={1100}
            sizes="(min-width: 1024px) 337px, 260px"
            src="/static/images/chris-cutout.png"
            style={{
              position: "relative",
              height: "100%",
              width: "auto" 
            }}
            width={713}
            priority
          />
        </Box>
      </Grid>

      <Box
        as="dl"
        display="flex"
        flexDirection={{
          base: "column",
          lg: "row" 
        }}
        gap={{ lg: 12 }}
        justifyContent="space-between"
        m={0}
        mt={{
          base: 10,
          lg: 0 
        }}
        pr={{ lg: "30px" }}
        pt={{ lg: 14 }}
      >
        {HOME_FACTS.map(fact => (
          <Box
            key={fact.title}
            borderColor="surface.border"
            borderTopWidth={{
              base: "1px",
              lg: 0 
            }}
            display="flex"
            flexDirection="column"
            gap={{
              base: "6px",
              lg: 2 
            }}
            py={{
              base: 5,
              lg: 0 
            }}
          >
            <Box
              as="dt" color="text.primary" fontFamily="heading"
              fontSize={{
                base: "24px",
                lg: "28px" 
              }} lineHeight={1.2} whiteSpace={{ lg: "nowrap" }}>
              {fact.title}
            </Box>
            <Box
              as="dd" color="text.secondary" fontSize={{
                base: "16px",
                lg: "18px" 
              }}
              lineHeight={1.5} m={0}>
              {fact.detail}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  </Box>
);
