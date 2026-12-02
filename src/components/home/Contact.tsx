import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { FiExternalLink } from "react-icons/fi";
import { SITE_CONTACT_EMAIL, STERK_LABS_URLS } from "../../constants/site.config";

const USE_SOFTWARE_URL = "https://usesoftware.com.au/";

type Bookend = {
  /** Path from the outer edge in, then the node at its inner end. */
  path: string;
  node: [number, number];
};

const Bookends = ({ id, width, height, bookends }: { id: string; width: number; height: number; bookends: Bookend[]; }) => (
  <svg
    aria-hidden="true"
    height={height}
    style={{ overflow: "visible" }}
    viewBox={`0 0 ${width} ${height}`}
    width={width}
  >
    <defs>
      <linearGradient
        gradientUnits="userSpaceOnUse" id={id} x1="0"
        x2={width} y1="0" y2="0">
        <stop offset="0" stopColor="#8BF7EF" />
        <stop offset="0.5" stopColor="#5AE0DB" stopOpacity="0.8" />
        <stop offset="1" stopColor="#2BA89D" />
      </linearGradient>
    </defs>
    {bookends.map(({ path, node: [cx, cy] }) => (
      <g key={path}>
        <path
          className="ct" d={path} fill="none"
          pathLength={1} stroke="#2ED3C4" strokeLinecap="round"
          strokeLinejoin="round" strokeOpacity="0.18" strokeWidth="8" />
        <path
          className="ct" d={path} fill="none"
          pathLength={1} stroke={`url(#${id})`} strokeLinecap="round"
          strokeLinejoin="round" strokeWidth="2" />
        <g className="cn">
          <circle
            cx={cx} cy={cy} fill="#090B0F"
            r="7" stroke={`url(#${id})`} strokeWidth="2" />
          <circle
            cx={cx} cy={cy} fill="#8BF7EF"
            r="2.5" />
        </g>
      </g>
    ))}
  </svg>
);

const DESKTOP_BOOKENDS: Bookend[] = [
  {
    path: "M0 380H176L208 348H344",
    node: [344, 348]
  },
  {
    path: "M1440 380H1264L1232 348H1096",
    node: [1096, 348]
  }
];

const Route = ({ label, name, href }: { label: string; name: string; href: string; }) => (
  <Box
    alignItems="center"
    className="group"
    color="inherit"
    display="flex"
    flexDirection="column"
    fontSize="14px"
    gap="4px"
    justifyContent={{
      base: "flex-start",
      lg: "center"
    }}
    lineHeight={1.5}
    minH="44px"
    asChild
  >
    <a href={href} rel="noopener noreferrer" target="_blank">
      <Box
        as="span" color="text.muted" order={{
          base: 2,
          lg: 0
        }}>
        {label}
      </Box>
      <Box
        _groupHover={{ color: "accent.primary" }} alignItems="center" as="span"
        color="text.secondary" display="inline-flex" fontWeight="medium"
        gap="6px" order={{
          base: 1,
          lg: 0
        }} transition="color 0.2s">
        {name}
        <FiExternalLink aria-hidden="true" size={10} />
      </Box>
    </a>
  </Box>
);

/** Section 9: the invitation, one button, and two signposts for work that belongs elsewhere. */
export const Contact = () => (
  <Box
    as="section"
    background="radial-gradient(ellipse 80% 60% at 50% 100%, rgba(46, 211, 196, 0.08) 0%, transparent 70%)"
    className="bookend"
    data-reveal=""
    id="contact"
    overflow="hidden"
    pb={{
      base: "96px",
      lg: "160px" 
    }}
    position="relative"
    pt={{
      base: "72px",
      lg: "120px" 
    }}
    px={{
      base: 4,
      md: 10,
      lg: 20 
    }}
    scrollMarginTop={{
      base: "calc(88px - 72px)",
      md: "calc(96px - 72px)",
      lg: 0
    }}
    textAlign="center"
  >
    <Box
      aria-hidden="true"
      hideBelow="lg"
      left="50%"
      pointerEvents="none"
      position="absolute"
      top={0}
      transform="translateX(-50%)"
    >
      <Bookends
        bookends={DESKTOP_BOOKENDS} height={560} id="contactTealDesktop"
        width={1440} />
    </Box>

    <Box maxW="640px" mx="auto" position="relative">
      <Heading
        as="h2" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "40px",
          lg: "60px" 
        }} fontWeight="normal" lineHeight={1.2}>
        Let's have a chat
      </Heading>
      <Text
        color="text.secondary" fontSize={{
          base: "17px",
          lg: "18px" 
        }} lineHeight={1.7}
        mt={{
          base: 5,
          lg: 7 
        }}>
        If you'd like to talk through an idea for a flow, or anything you've seen here, I'd love to grab a coffee and hear more from you.
      </Text>

      <Box
        display="flex"
        justifyContent="center"
        mt={{
          base: 8,
          lg: 10 
        }}
      >
        <Button
          fontSize="18px" h="auto" px={{
            base: 8,
            lg: 9 
          }}
          py={4} variant="primary" asChild>
          <a href={`mailto:${SITE_CONTACT_EMAIL}`}>Get in touch</a>
        </Button>
      </Box>

      <Box
        alignItems="start"
        display="grid"
        gap={{
          base: 6,
          lg: 10 
        }}
        gridTemplateColumns="minmax(0, 1fr) 1px minmax(0, 1fr)"
        maxW="480px"
        mt={{
          base: 12,
          lg: "72px"
        }}
        mx="auto"
      >
        <Route href={USE_SOFTWARE_URL} label="Apps & custom software" name="USE Software" />
        <Box
          alignSelf="stretch" aria-hidden="true" background="surface.border"
          w="1px" />
        <Route href={STERK_LABS_URLS} label="Websites & audits" name="Sterk Labs" />
      </Box>
    </Box>
  </Box>
);
