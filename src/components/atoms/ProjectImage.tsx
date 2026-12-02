import { Box } from "@chakra-ui/react";
import NextImage from "next/image";
import type { FC } from "react";
import { publicImageSize } from "../../utils/image-size";
import { IMAGE_BG_GRADIENT } from "../../theme/definitions/layers.gradients";

type ProjectImageProps = {
  src: string;
  alt?: string;
  /** Shows the alt text as a caption under the image. */
  showAlt?: boolean;
  /** Caps the frame's width (any CSS length) and centres it, for tall images. */
  maxWidth?: string;
};

/** An MDX image in a tinted frame, sized from the file so there is no layout shift. */
export const ProjectImage: FC<ProjectImageProps> = ({ src, alt = "", showAlt, maxWidth }) => {
  const { width, height } = publicImageSize(src);
  return (
    <Box
      as="figure"
      bg={IMAGE_BG_GRADIENT}
      borderRadius="lg"
      marginInline={maxWidth ? "auto" : undefined}
      maxWidth={maxWidth}
      my={6}
      p={4}
      width="100%"
    >
      <NextImage
        alt={alt}
        height={height}
        sizes="(min-width: 672px) 672px, 100vw"
        src={src}
        style={{
          objectFit: "contain",
          width: "100%",
          height: "auto"
        }}
        width={width}
      />
      {showAlt ? (
        <Box
          as="figcaption"
          color="text.secondary"
          fontSize="sm"
          mt={4}
        >
          {alt}
        </Box>
      ) : null}
    </Box>
  );
};
