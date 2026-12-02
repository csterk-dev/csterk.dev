import { Box } from "@chakra-ui/react";
import NextImage from "next/image";
import type { FC } from "react";

type LaptopProps = {
  /** Screenshot for the screen. Without one the screen shows an "In progress" panel. */
  image?: {
    src: string;
    alt: string;
  };
  /** The large rows: a glow behind the laptop and no side padding on desktop. */
  featured?: boolean;
  sizes: string;
};

/**
 * A laptop drawn in CSS. The classes (`lap-wrap`, `lap-in`, `lap-hover`, `lid`) are what home.css animates:
 * the lid opens when the nearest `[data-reveal]` ancestor is flagged `data-in`.
 */
export const Laptop: FC<LaptopProps> = ({ image, featured = false, sizes }) => (
  <Box
    pb={{
      base: 2,
      lg: featured ? 0 : 3 
    }} px={{
      base: "8%",
      lg: featured ? 0 : "9%" 
    }}>
    <Box className="lap-wrap" position="relative">
      {featured ? <Box
        aria-hidden="true"
        background="radial-gradient(ellipse 60% 55% at 50% 55%, rgba(46, 211, 196, 0.14) 0%, transparent 70%)"
        inset="-12% -8% -18%"
        position="absolute"
      /> : null}
      <Box className="lap-in" position="relative">
        <Box className="lap-hover">
          <Box
            background="#0B0D11"
            borderBottomWidth={0}
            borderColor="surface.border"
            borderRadius={{
              base: "12px 12px 0 0",
              lg: "16px 16px 0 0" 
            }}
            borderWidth="1px"
            boxShadow="inset 0 1px 0 rgba(228, 232, 238, 0.06)"
            className="lid"
            pb="2.6%"
            position="relative"
            pt="3.2%"
            px="3.2%"
          >
            <Box
              aria-hidden="true"
              background="surface.raised"
              borderRadius="full"
              h={{
                base: "4px",
                lg: "6px" 
              }}
              left="50%"
              ml={{
                base: "-2px",
                lg: "-3px" 
              }}
              position="absolute"
              top="1.3%"
              w={{
                base: "4px",
                lg: "6px" 
              }}
            />
            <Box
              aspectRatio="16 / 10" background="#050608" borderRadius={{
                base: "2px",
                lg: "3px" 
              }}
              overflow="hidden" position="relative">
              {image ? (
                <NextImage
                  alt={image.alt}
                  sizes={sizes}
                  src={image.src}
                  style={{
                    objectFit: "cover",
                    objectPosition: "top"
                  }}
                  fill
                />
              ) : (
                <Box
                  alignItems="center"
                  background="radial-gradient(ellipse 70% 60% at 50% 100%, rgba(46, 211, 196, 0.12) 0%, transparent 70%)"
                  display="flex"
                  flexDirection="column"
                  gap={{
                    base: 2,
                    lg: "10px" 
                  }}
                  inset={0}
                  justifyContent="center"
                  position="absolute"
                  px="12%"
                  textAlign="center"
                >
                  <Box
                    alignItems="center" color="text.primary" display="inline-flex"
                    fontFamily="heading" fontSize={{
                      base: "16px",
                      lg: "20px" 
                    }} gap={{
                      base: 2,
                      lg: "10px" 
                    }}>
                    <Box
                      aria-hidden="true" background="accent.primary" borderRadius="full"
                      boxShadow="0 0 8px rgba(46, 211, 196, 0.9)" h="8px" w="8px" />
                    In progress
                  </Box>
                  <Box
                    color="text.muted" fontSize={{
                      base: "13px",
                      lg: "14px" 
                    }} lineHeight={1.5}>
                    Currently writing this one up. Check back here when it's done.
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
          <Box
            aria-hidden="true"
            background="linear-gradient(#3A404A, #1A1D22 60%, #0F1114)"
            borderRadius={{
              base: "2px 2px 10px 10px",
              lg: "2px 2px 14px 14px" 
            }}
            boxShadow={{
              base: "0 16px 32px rgba(0, 0, 0, 0.6)",
              lg: "0 24px 48px rgba(0, 0, 0, 0.6)" 
            }}
            h={{
              base: "10px",
              lg: "16px" 
            }}
            mx="-9%"
            position="relative"
          >
            <Box
              background="#14171B"
              borderRadius="0 0 6px 6px"
              h={{
                base: "3px",
                lg: "5px" 
              }}
              left="50%"
              position="absolute"
              top={0}
              transform="translateX(-50%)"
              w="14%"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  </Box>
);
