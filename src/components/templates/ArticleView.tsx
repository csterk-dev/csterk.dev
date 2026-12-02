import { Box } from "@chakra-ui/react";
import dayjs from "dayjs";
import { BASE_URL, SITE_OWNER } from "../../constants/site.config";
import { absoluteUrl, readingTimeMinutes } from "../../utils/content";
import { getMDXComponent } from "../../utils/mdx";
import { Container } from "../atoms/Container";
import { JsonLd } from "../atoms/JsonLd";
import { MDXComponents } from "../atoms/MDXComponents";
import { ProjectHero } from "../molecules/ProjectHero";

type ArticleViewProps = {
  title: string;
  description?: string;
  image?: string;
  date?: string;
  tags: string[];
  raw: string;
  code: string;
  /** Route of the page, used for the structured data URL. */
  path: string;
};

/** A case study or a writing post: the hero card, then the MDX body. */
export const ArticleView = ({ title, description, image, date, tags, raw, code, path }: ArticleViewProps) => {
  const MDXContent = getMDXComponent(code);

  return (
    <>
      {date ?
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: title,
            description: description ?? "",
            image: image ? [absoluteUrl(image)] : [],
            datePublished: date,
            dateModified: date,
            url: `${BASE_URL}${path}`,
            author: {
              "@type": "Person",
              name: SITE_OWNER
            },
            publisher: {
              "@type": "Organization",
              name: SITE_OWNER,
              logo: {
                "@type": "ImageObject",
                url: `${BASE_URL}/static/images/chris-avatar.png`
              }
            }
          }}
        /> :
        null
      }
      <Container
        px={{
          base: 8,
          md: 20
        }}
      >
        <Box as="article" paddingBottom={16}>
          <ProjectHero
            description={description}
            maxWidth="4xl"
            mt={10}
            mx="auto"
            publishedDate={date ? dayjs(date).format("D MMM YYYY") : undefined}
            readingTimeMinutes={readingTimeMinutes(raw)}
            tags={tags}
            title={title}
          />
          <Box
            maxWidth="2xl"
            mx="auto"
            pt={8}
          >
            <MDXContent components={MDXComponents} />
          </Box>
        </Box>
      </Container>
    </>
  );
};
