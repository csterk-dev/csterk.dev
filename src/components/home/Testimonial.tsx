import { Box, type BoxProps } from "@chakra-ui/react";
import NextImage from "next/image";
import { TESTIMONIAL } from "./content";

const NOTCH_X = 90;
const NOTCH_DROP = 26;

/** The card's top-right corner steps down, so the page shows through above the step. */
const NOTCH_CLIP = `polygon(0 0, calc(100% - ${NOTCH_X}px) 0, calc(100% - ${NOTCH_X - NOTCH_DROP}px) ${NOTCH_DROP}px, 100% ${NOTCH_DROP}px, 100% 100%, 0 100%)`;

/** A glow-coloured line drawn along the card's edge, from a fade-in on the top edge down the step. */
const Trace = ({ width, display }: { width: number; display: BoxProps["display"]; }) => {
  const id = `testimonial-trace-${width}`;
  const stepX = width - NOTCH_X;
  const path = `M0 0.75 H${stepX} L${stepX + NOTCH_DROP} ${NOTCH_DROP + 0.75} H${width}`;
  return (
    <Box
      aria-hidden="true" display={display} h="28px"
      position="absolute" right={0} top={0}
      w={`${width}px`}>
      <svg
        fill="none" height="28" viewBox={`0 0 ${width} 28`}
        width={width}>
        <defs>
          <linearGradient
            id={id} x1="0" x2="1"
            y1="0" y2="0">
            <stop offset="0" stopColor="#8bf7ef" stopOpacity="0" />
            <stop offset="0.5" stopColor="#5ae0db" stopOpacity="0.8" />
            <stop offset="1" stopColor="#2ba89d" />
          </linearGradient>
        </defs>
        <path
          d={path} opacity="0.9" stroke={`url(#${id})`}
          strokeWidth="1.5" />
      </svg>
    </Box>
  );
};

/** Section 7: one client quote on a raised card, with the client's mark beside the name. */
export const Testimonial = () => (
  <Box
    as="section"
    id="testimonial"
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
    <Box
      as="figure"
      filter="drop-shadow(0 0 4px rgba(46, 211, 196, 0.35))"
      m={0}
      maxW="920px"
      mx="auto"
      position="relative"
    >
      <Box
        background="surface.raised"
        borderRadius="12px"
        clipPath={NOTCH_CLIP}
        display="flex"
        flexDirection="column"
        gap={{
          base: 4,
          lg: 6 
        }}
        pb={{
          base: 6,
          lg: 14 
        }}
        pt={{
          base: 7,
          lg: 14 
        }}
        px={{
          base: 6,
          lg: 14 
        }}
      >
        <Box
          aria-hidden="true"
          color="accent.subtle"
          fontFamily="heading"
          fontSize={{
            base: "80px",
            lg: "96px" 
          }}
          h={{
            base: "36px",
            lg: "43px" 
          }}
          lineHeight={0.62}
        >
          &ldquo;
        </Box>

        <Box
          as="blockquote"
          color="text.primary"
          fontFamily="heading"
          fontSize={{
            base: "28px",
            lg: "40px" 
          }}
          fontWeight="bold"
          lineHeight={1.3}
          m={0}
          textWrap="balance"
        >
          {TESTIMONIAL.quote}
        </Box>

        <Box
          as="p"
          color="text.secondary"
          fontSize={{
            base: "16px",
            lg: "18px" 
          }}
          lineHeight={1.6}
          m={0}
        >
          {TESTIMONIAL.support}
        </Box>

        <Box
          aria-hidden="true"
          background="accent.secondary"
          boxShadow="0 0 4px rgba(46, 211, 196, 0.35)"
          h="1px"
          opacity={0.6}
        />

        <Box
          alignItems="center"
          as="figcaption"
          display="flex"
          gap={{
            base: 4,
            lg: 5 
          }}>
          <Box
            alignItems="center"
            background="#F5F7FA"
            borderRadius="full"
            boxShadow="0 0 0 1px rgba(46, 211, 196, 0.55), 0 0 4px rgba(46, 211, 196, 0.35)"
            display="flex"
            flex="none"
            h={{
              base: "52px",
              lg: "64px" 
            }}
            justifyContent="center"
            w={{
              base: "52px",
              lg: "64px" 
            }}
          >
            <NextImage
              alt={TESTIMONIAL.logo.alt}
              height={39}
              src={TESTIMONIAL.logo.src}
              style={{
                width: "60%",
                height: "60%",
                objectFit: "contain" 
              }}
              width={39}
            />
          </Box>
          <Box
            display="flex" flexDirection="column" gap="2px"
            minW={0}>
            <Box
              as="span" color="text.primary" fontSize="18px"
              fontWeight="semibold" lineHeight={1.5}>
              {TESTIMONIAL.name}
            </Box>
            <Box
              as="span" color="text.secondary" fontSize="16px"
              lineHeight={1.5}>
              {TESTIMONIAL.role}
            </Box>
          </Box>
        </Box>
      </Box>
      <Trace
        display={{
          base: "none",
          lg: "block" 
        }} width={340} />
      <Trace
        display={{
          base: "block",
          lg: "none" 
        }} width={220} />
    </Box>
  </Box>
);
