import { Box, Heading, Text } from "@chakra-ui/react";
import type { CSSProperties } from "react";
import { FiArrowRight } from "react-icons/fi";
import { HOME_HELP_AREAS } from "./content";
import { HelpGrid } from "./HelpGrid";
import { SectionLink } from "./SectionLink";

/** Section 3: five areas of work as cards. The front-end card is the one the entrance waits for, since the bottom row enters first. */
export const WhereIHelp = () => (
  <Box
    as="section"
    id="help"
    pb={{
      base: "96px",
      lg: "160px" 
    }}
    position="relative"
    pt={{
      base: 0,
      lg: "32px"
    }}
    px={{
      base: 4,
      md: 10,
      lg: 20 
    }}
    scrollMarginTop={{
      base: "88px",
      md: "96px",
      lg: "calc(96px - 32px)"
    }}
  >
    <HelpGrid
      gap={{
        base: 4,
        lg: 8 
      }}
      maxW="1280px"
      mx="auto"
      templateColumns={{
        md: "repeat(2, minmax(0, 1fr))",
        lg: "repeat(3, minmax(0, 1fr))"
      }}
    >
      <Box
        gridColumn={{
          md: "1 / -1",
          lg: "auto" 
        }} 
        mb={{
          base: 4,
          lg: 0 
        }} 
        pr={{ lg: 4 }}
        py={{ lg: 8 }}
      >
        <Heading
          as="h2" color="text.primary" fontFamily="heading"
          fontSize={{
            base: "32px",
            lg: "48px" 
          }} fontWeight="normal" lineHeight={1.2}>
          Where I help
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
          These are the areas I tend to work in, usually alongside the rest of the team.
        </Text>
      </Box>

      {HOME_HELP_AREAS.map(area => (
        <Box
          key={area.key}
          className="help"
          data-glow=""
          data-trigger={area.key === "front-end" ? "" : undefined}
          style={{ "--d": area.delay } as CSSProperties}
        >
          <Box
            as="article"
            background="surface.raised"
            borderRadius="12px"
            boxShadow="0 0 4px rgba(46, 211, 196, 0.35)"
            display="flex"
            flexDirection="column"
            h="100%"
            pb={area.linkLabel ? {
              base: 3,
              lg: 8 
            } : {
              base: 6,
              lg: 8 
            }}
            position="relative"
            pt={{
              base: 6,
              lg: 8 
            }}
            px={{
              base: 6,
              lg: 8 
            }}
            zIndex={1}
          >
            <Text
              className="help-lab" color="text.muted" fontSize={{
                base: "12px",
                lg: "13px" 
              }}
              fontWeight="semibold" letterSpacing="0.08em" textTransform="uppercase">
              {area.label}
            </Text>
            <Heading
              as="h3" color="text.primary" fontFamily="heading"
              fontSize={{
                base: "22px",
                lg: "26px" 
              }} fontWeight="normal" lineHeight={1.25}
              mt={{
                base: "10px",
                lg: 3 
              }}>
              {area.title}
            </Heading>
            <Text
              color="text.secondary" fontSize="16px" lineHeight={1.6}
              mt={{
                base: "10px",
                lg: 3 
              }}>
              {area.body}
            </Text>
            {area.linkLabel ? (
              <Box
                alignItems="center"
                className="help-link"
                color="text.secondary"
                display="inline-flex"
                fontSize="15px"
                fontWeight="medium"
                gap={2}
                minH="44px"
                mt="auto"
                pt={{ lg: 6 }}
                w="fit-content"
                asChild
              >
                <SectionLink href="/#work">
                  {area.linkLabel}
                  <FiArrowRight aria-hidden="true" size={14} />
                </SectionLink>
              </Box>
            ) : null}
          </Box>
        </Box>
      ))}
    </HelpGrid>
  </Box>
);
