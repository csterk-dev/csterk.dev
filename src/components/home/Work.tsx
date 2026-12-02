import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import { FiExternalLink } from "react-icons/fi";
import { STERK_LABS_URLS } from "../../constants/site.config";
import { WORK_FEATURED, WORK_IN_PROGRESS, WORK_MORE, type WorkItem } from "./content";
import { GoLabel, ProjectLink } from "./ProjectLink";
import { Laptop } from "./Laptop";
import { Tag } from "./Tag";

const TagRow = ({ tags }: { tags: string[]; }) => (
  <Box display="flex" flexWrap="wrap" gap={2}>
    {tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
  </Box>
);

/** A large row: laptop beside the story. `mirrored` swaps the sides on desktop. */
const FeatureRow = ({ item, mirrored = false }: { item: WorkItem; mirrored?: boolean; }) => (
  <ProjectLink
    alignItems="center"
    data-reveal=""
    display="grid"
    gap={{
      base: 4,
      lg: 20 
    }}
    gridTemplateColumns={{ lg: mirrored ? "minmax(0, 5fr) minmax(0, 7fr)" : "minmax(0, 7fr) minmax(0, 5fr)" }}
    href={item.href}
    px={{ lg: 10 }}
  >
    <Box order={{ lg: mirrored ? 2 : 1 }}>
      <Laptop image={item.image} sizes="(min-width: 1024px) 700px, 100vw" featured />
    </Box>
    <Box
      display="flex" flexDirection="column" gap={{
        base: 4,
        lg: 5 
      }}
      order={{ lg: mirrored ? 1 : 2 }}>
      <Heading
        as="h3" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "28px",
          lg: "40px" 
        }} fontWeight="normal" lineHeight={1.2}
        mt={{
          base: 4,
          lg: 0 
        }}>
        {item.title}
      </Heading>
      <TagRow tags={item.tags} />
      <Text
        color="text.secondary" fontSize={{
          base: "16px",
          lg: "18px" 
        }} lineHeight={1.6}>
        {item.body}
      </Text>
      {item.href && item.linkLabel ? <GoLabel href={item.href} label={item.linkLabel} /> : null}
    </Box>
  </ProjectLink>
);

/** A small card under the feature rows. */
const CompactCard = ({ item }: { item: WorkItem; }) => (
  <ProjectLink
    data-reveal="" display="flex" flexDirection="column"
    gap={4} href={item.href}>
    <Laptop image={item.image} sizes="(min-width: 1024px) 520px, 100vw" />
    <Heading
      as="h3" color="text.primary" fontFamily="heading"
      fontSize={{
        base: "24px",
        lg: "28px" 
      }} fontWeight="normal" lineHeight={1.2}
      mt={{
        base: 4,
        lg: 3 
      }}>
      {item.title}
    </Heading>
    <TagRow tags={item.tags} />
    <Text color="text.secondary" fontSize="16px" lineHeight={1.6}>
      {item.body}
    </Text>
    {item.href && item.linkLabel ? <GoLabel
      fontSize={{
        base: "16px",
        lg: "15px" 
      }} href={item.href} label={item.linkLabel} /> : null}
  </ProjectLink>
);

/** Section 5: feature rows, write-ups in progress, the studio band, and more work. */
export const Work = () => (
  <Box
    as="section"
    id="work"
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
      <Heading
        as="h2" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "32px",
          lg: "48px" 
        }} fontWeight="normal" lineHeight={1.2}>
        Selected work
      </Heading>
      <Text
        color="text.secondary" fontSize={{
          base: "17px",
          lg: "18px" 
        }} lineHeight={1.6}
        maxW="34em" mt={{
          base: 4,
          lg: 5 
        }}>
        A few projects, and how I worked on them with the people involved.
      </Text>

      <Box
        display="flex" flexDirection="column" gap={{
          base: "72px",
          lg: "140px" 
        }}
        mt={{
          base: 12,
          lg: 24 
        }}>
        {WORK_FEATURED.map((item, index) => <FeatureRow key={item.key} item={item} mirrored={index % 2 === 1} />)}
      </Box>

      <Grid
        gap={{
          base: "72px",
          lg: 16 
        }} gridTemplateColumns={{ lg: "repeat(2, minmax(0, 1fr))" }} mt={{
          base: "72px",
          lg: "140px" 
        }}>
        {WORK_IN_PROGRESS.map(item => <CompactCard key={item.key} item={item} />)}
      </Grid>

      <Box
        _groupHover={{ borderColor: "rgba(46, 211, 196, 0.5)" }}
        alignItems={{
          base: "flex-start",
          lg: "center" 
        }}
        background="radial-gradient(ellipse 60% 90% at 100% 0%, rgba(46, 211, 196, 0.06) 0%, transparent 60%), linear-gradient(135deg, #0B2A2A 0%, #0C1C1F 100%)"
        borderColor="rgba(46, 211, 196, 0.28)"
        borderRadius="16px"
        borderWidth="1px"
        className="group"
        color="inherit"
        display="flex"
        flexDirection={{
          base: "column",
          lg: "row" 
        }}
        gap={{
          base: 6,
          lg: 12 
        }}
        justifyContent="space-between"
        mt={{
          base: "72px",
          lg: "140px" 
        }}
        overflow="hidden"
        position="relative"
        px={{
          base: 6,
          lg: 16 
        }}
        py={{
          base: 8,
          lg: 14 
        }}
        transition="border-color 0.2s"
        asChild
      >
        <a href={STERK_LABS_URLS} rel="noopener noreferrer" target="_blank">
          <Box
            aria-hidden="true"
            backgroundImage="radial-gradient(circle, rgba(139, 247, 239, 0.55) 1.2px, transparent 1.7px)"
            backgroundPosition={{
              base: "right 6px top 6px",
              lg: "right 6px center" 
            }}
            backgroundSize="14px 14px"
            bottom={0}
            css={{
              maskImage: {
                base: "radial-gradient(ellipse 100% 70% at 100% 0%, #000 0%, rgba(0, 0, 0, 0.35) 45%, transparent 80%)",
                lg: "linear-gradient(to left, #000 0%, rgba(0, 0, 0, 0.45) 35%, transparent 100%)"
              }
            }}
            opacity={0.65}
            position="absolute"
            right={0}
            top={0}
            w={{
              base: "55%",
              lg: "38%" 
            }}
          />
          <Box maxW="560px" position="relative">
            <Text
              color="brand.300" fontSize={{
                base: "12px",
                lg: "13px" 
              }} fontWeight="semibold"
              letterSpacing="0.08em" textTransform="uppercase">
              My studio
            </Text>
            <Heading
              as="h3" color="text.primary" fontFamily="heading"
              fontSize={{
                base: "30px",
                lg: "40px" 
              }} fontWeight="normal" lineHeight={1.2}
              mt={{
                base: "10px",
                lg: 3 
              }}>
              Sterk Labs
            </Heading>
            <Text
              color="text.secondary" fontSize={{
                base: "16px",
                lg: "18px" 
              }} lineHeight={1.6}
              mt={{
                base: "10px",
                lg: 3 
              }}>
              Websites I build for small businesses through my own studio.
            </Text>
          </Box>
          <Box
            _groupHover={{
              background: "rgba(46, 211, 196, 0.12)",
              color: "accent.hover"
            }}
            alignItems="center"
            as="span"
            borderColor="accent.primary"
            borderRadius="6px"
            borderWidth="1px"
            color="accent.primary"
            display="inline-flex"
            flex="none"
            fontSize="16px"
            fontWeight="medium"
            gap={2}
            minH="44px"
            position="relative"
            px={5}
            py={3}
            transition="background 0.15s, color 0.15s"
          >
            See it on Sterk Labs
            <FiExternalLink aria-hidden="true" size={12} />
          </Box>
        </a>
      </Box>

      <Heading
        as="h3" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "26px",
          lg: "32px" 
        }} fontWeight="normal" lineHeight={1.2}
        mt={{
          base: 20,
          lg: "140px" 
        }}>
        More work
      </Heading>
      <Grid
        gap={16} gridTemplateColumns={{ lg: "repeat(2, minmax(0, 1fr))" }} mt={{
          base: 8,
          lg: 10 
        }}>
        {WORK_MORE.map(item => <CompactCard key={item.key} item={item} />)}
      </Grid>
    </Box>
  </Box>
);
