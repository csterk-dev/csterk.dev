import { Box } from "@chakra-ui/react";
import NextImage from "next/image";
import type { FC } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ProjectLink } from "../home/ProjectLink";
import type { NextStudy } from "./next-study";

/** The next case study as a row like the writing list's: the product's screenshot where the date sits, then title and summary. */
export const NextStudyCard: FC<{ study: NextStudy; }> = ({ study }) => {
  const image = study.studyImage ?? study.image;
  const fit = study.studyImage?.fit ?? "cover";

  return (
    <Box aria-label="Next case study" as="aside" mt={10}>
      <Box
        color="text.muted"
        fontSize="12px"
        fontWeight="semibold"
        letterSpacing="0.08em"
        mb={4}
        textTransform="uppercase"
      >
        Next case study
      </Box>
      <ProjectLink
        _hover={{ borderColor: "accent.subtle" }}
        alignItems="center"
        bg="surface.raised"
        borderColor="surface.border"
        borderRadius="xl"
        borderWidth="1px"
        display="grid"
        gap={{
          base: 5,
          md: 8
        }}
        gridTemplateColumns={{
          base: "minmax(0, 1fr)",
          md: image ? "200px minmax(0, 1fr) auto" : "minmax(0, 1fr) auto"
        }}
        href={study.href}
        px={{
          base: 5,
          md: 6
        }}
        py={{
          base: 5,
          md: 6
        }}
        transition="border-color 0.2s"
      >
        {image ? (
          <Box
            bg="#0B0D11"
            borderColor="surface.border"
            borderRadius="md"
            borderWidth="1px"
            overflow="hidden"
            position="relative"
            style={{ aspectRatio: "16 / 10" }}
          >
            <NextImage
              alt={image.alt}
              sizes="(min-width: 768px) 200px, 100vw"
              src={image.src}
              style={{
                objectFit: fit,
                padding: fit === "contain" ? "8px" : 0
              }}
              fill
            />
          </Box>
        ) : null}
        <Box as="span">
          <Box
            _groupHover={{ color: "accent.primary" }}
            as="span"
            color="text.primary"
            display="block"
            fontSize={{
              base: "20px",
              md: "24px"
            }}
            fontWeight="medium"
            lineHeight={1.35}
            transition="color 0.2s"
          >
            {study.title}
          </Box>
          <Box
            as="span"
            color="text.muted"
            display="block"
            fontSize={{
              base: "15px",
              md: "16px"
            }}
            lineHeight={1.6}
            mt={2}
          >
            {study.body}
          </Box>
        </Box>
        <Box
          _groupHover={{
            color: "accent.primary",
            transform: "translateX(4px)"
          }}
          as="span"
          color="text.muted"
          hideBelow="md"
          transition="color 0.2s, transform 0.2s"
        >
          <FiArrowRight aria-hidden="true" size={18} />
        </Box>
      </ProjectLink>
    </Box>
  );
};
