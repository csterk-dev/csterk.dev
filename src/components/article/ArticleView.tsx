import { Box } from "@chakra-ui/react";
import dayjs from "dayjs";
import { BASE_URL, SITE_OWNER } from "../../constants/site.config";
import { absoluteUrl, readingTimeMinutes } from "../../utils/content";
import { getMDXComponent } from "../../utils/mdx";
import { outlineFromMarkdown } from "../../utils/slug";
import { Container } from "../ui/Container";
import { JsonLd } from "../ui/JsonLd";
import { MDXComponents } from "../mdx/MDXComponents";
import { ProjectImage } from "../mdx/ProjectImage";
import { Facts, Summary } from "../case-study/blocks";
import { CaseStudyHero } from "../case-study/CaseStudyHero";
import { ContactBanner } from "../case-study/ContactBanner";
import type { NextStudy } from "../case-study/next-study";
import { NextStudyCard } from "../case-study/NextStudyCard";
import { Outline } from "../case-study/Outline";
import { ProjectHero } from "./ProjectHero";

export type StudyProps = {
  headline: string;
  standfirst: string;
  summary: string;
  facts: { label: string; value: string; }[];
  heroImage: { src: string; alt: string; maxWidth?: string; };
  nextStudy?: NextStudy;
};

type ArticleViewProps = {
  title: string;
  description?: string;
  /** Set on case studies, which get the case-study hero, summary, facts, contact banner and next study. Posts keep the card. */
  study?: StudyProps;
  image?: string;
  date?: string;
  tags: string[];
  raw: string;
  code: string;
  /** Route of the page, used for the structured data URL. */
  path: string;
};

/** A case study or a writing post: the hero card, then the MDX body. */
export const ArticleView = ({ title, description, study, image, date, tags, raw, code, path }: ArticleViewProps) => {
  const MDXContent = getMDXComponent(code);
  const outline = study ? outlineFromMarkdown(raw) : [];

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
                url: `${BASE_URL}/static/images/chris-avatar-teal.png`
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
          {study ? (
            <CaseStudyHero
              headline={study.headline}
              readingTimeMinutes={readingTimeMinutes(raw)}
              standfirst={study.standfirst}
              tags={tags}
              title={title}
            />
          ) : (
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
          )}
          <Box
            display="grid"
            gridTemplateColumns={{ xl: "minmax(0, 1fr) minmax(0, 42rem) minmax(0, 1fr)" }}
          >
            <Box
              gridColumn={{ xl: 2 }}
              maxWidth="2xl"
              mx="auto"
              pt={8}
              width="100%"
            >
              {study ? (
                <>
                  <ProjectImage {...study.heroImage} />
                  <Summary>{study.summary}</Summary>
                  <Facts items={study.facts} />
                </>
              ) : null}
              <MDXContent components={MDXComponents} />
              {study ? <ContactBanner /> : null}
              {study?.nextStudy ? <NextStudyCard study={study.nextStudy} /> : null}
            </Box>
            {outline.length >= 3 ? (
              <Box
                gridColumn={{ xl: 3 }} gridRow={{ xl: 1 }} paddingInlineStart={12}
                width="16rem">
                <Outline items={outline} />
              </Box>
            ) : null}
          </Box>
        </Box>
      </Container>
    </>
  );
};
