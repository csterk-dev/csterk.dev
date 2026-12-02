import { Box, Heading, Text } from "@chakra-ui/react";
import type { CSSProperties } from "react";
import { HOME_STEPS } from "./content";

/** The desktop trace. Nodes sit at the left edge of each of the three step columns. */
const TRACE_PATH = "M8 20H200L216 36H320L336 20H640L656 4H736L752 20H1200L1216 4H1280";
const NODE_X = [8, 456, 904];
const STEP_DELAYS = ["0s", "0.43s", "0.87s"];

const Node = ({ cx, gradient }: { cx: number; gradient: string; }) => (
  <>
    <circle
      cx={cx} cy="20" fill="#090B0F"
      r="7" stroke={gradient} strokeWidth="2" />
    <circle
      cx={cx} cy="20" fill="#8BF7EF"
      r="2.5" />
  </>
);

/** Section 4: three steps along a line, then the closing sentence. The line is a trace on desktop and a vertical rule on phones. */
export const HowIWork = () => (
  <Box
    as="section"
    id="how"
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
    <Box className="steps" maxW="1280px" mx="auto">
      <Heading
        as="h2" color="text.primary" fontFamily="heading"
        fontSize={{
          base: "32px",
          lg: "48px" 
        }} fontWeight="normal" lineHeight={1.2}>
        How I work
      </Heading>

      <Box hideBelow="lg" mt={14}>
        <svg
          aria-hidden="true" style={{
            display: "block",
            overflow: "visible",
            width: "100%",
            height: "auto" 
          }} viewBox="0 0 1280 48">
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse" id="stepsTeal" x1="0"
              x2="1280" y1="0" y2="0">
              <stop offset="0" stopColor="#8BF7EF" />
              <stop offset="0.5" stopColor="#5AE0DB" stopOpacity="0.8" />
              <stop offset="1" stopColor="#2BA89D" />
            </linearGradient>
          </defs>
          <path
            className="trace-l" d={TRACE_PATH} fill="none"
            stroke="#2ED3C4" strokeLinecap="round" strokeLinejoin="round"
            strokeOpacity="0.18" strokeWidth="8" />
          <path
            className="trace-l" d={TRACE_PATH} fill="none"
            stroke="url(#stepsTeal)" strokeLinecap="round" strokeLinejoin="round"
            strokeWidth="2" />
          {NODE_X.map((cx, index) => (
            <g key={cx} className="node" style={{ "--d": STEP_DELAYS[index] } as CSSProperties}>
              <Node cx={cx} gradient="url(#stepsTeal)" />
            </g>
          ))}
        </svg>
      </Box>

      <Box
        mt={{
          base: 10,
          lg: 6 
        }} pl={{
          base: "41px",
          lg: 0 
        }} position="relative">
        <Box
          aria-hidden="true"
          background="linear-gradient(#8BF7EF, rgba(90, 224, 219, 0.8) 50%, #2BA89D)"
          borderRadius="1px"
          bottom="24px"
          boxShadow="0 0 6px rgba(46, 211, 196, 0.45)"
          hideFrom="lg"
          left="8px"
          position="absolute"
          top="9px"
          w="2px"
        />
        <Box
          as="ol"
          display="grid"
          gap={{
            base: 10,
            lg: 16 
          }}
          gridTemplateColumns={{ lg: "repeat(3, minmax(0, 1fr))" }}
          listStyleType="none"
          m={0}
          p={0}
        >
          {HOME_STEPS.map((step, index) => (
            <Box
              key={step.title} as="li" className="step"
              position="relative" style={{ "--d": STEP_DELAYS[index] } as CSSProperties}>
              <Box
                aria-hidden="true" hideFrom="lg" left="-41px"
                position="absolute" top={0}>
                <svg height="18" viewBox="0 0 18 18" width="18">
                  <circle
                    cx="9" cy="9" fill="#090B0F"
                    r="7" stroke="#5AE0DB" strokeWidth="2" />
                  <circle
                    cx="9" cy="9" fill="#8BF7EF"
                    r="2.5" />
                </svg>
              </Box>
              <Text
                color="text.muted" fontFamily="heading" fontSize="14px"
                letterSpacing="0.08em" lineHeight="18px">
                {String(index + 1).padStart(2, "0")}
              </Text>
              <Heading
                as="h3" color="text.primary" fontFamily="heading"
                fontSize={{
                  base: "24px",
                  lg: "28px" 
                }} fontWeight="normal" lineHeight={1.25}
                mt={2}>
                {step.title}
              </Heading>
              <Text
                color="text.secondary" fontSize={{
                  base: "16px",
                  lg: "17px" 
                }} lineHeight={1.6}
                maxW="24em" mt={{
                  base: "10px",
                  lg: 3 
                }}>
                {step.body}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>

      <Text
        className="step"
        color="text.primary"
        fontFamily="heading"
        fontSize={{
          base: "22px",
          lg: "28px" 
        }}
        lineHeight={{
          base: 1.4,
          lg: 1.35 
        }}
        maxW="30em"
        mt={{
          base: 14,
          lg: 24 
        }}
        style={{ "--d": "1.4s" } as CSSProperties}
      >
        Because I do both the design and the front end, the decisions we make on screen are
        {" "}
        <Box as="span" color="accent.primary">the ones that go live</Box>
        .
      </Text>
    </Box>
  </Box>
);
