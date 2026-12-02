import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box } from "@chakra-ui/react";
import dayjs from "dayjs";
import { projects as allProjects } from "@velite";
import { Container } from "../../../components/atoms/Container";
import { JsonLd } from "../../../components/atoms/JsonLd";
import { MDXComponents } from "../../../components/atoms/MDXComponents";
import { ProjectHero } from "../../../components/molecules/ProjectHero";
import { BASE_URL, SITE_OWNER } from "../../../constants/site.config";
import { getMDXComponent } from "../../../utils/mdx";

const WORDS_PER_MINUTE = 200;

const readingTimeMinutes = (rawBody: string): number => {
  const words = rawBody
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

const absoluteUrl = (path: string) => path.startsWith("http") ? path : `${BASE_URL}${path}`;

type ProjectPageProps = {
  params: Promise<{ slug: string; }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => allProjects.map((project) => ({ slug: project.slug }));

export const generateMetadata = async ({ params }: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description ?? undefined,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description ?? undefined,
      images: project.image ? [
        {
          url: absoluteUrl(project.image),
          width: 1200,
          height: 630,
          alt: project.title
        }
      ] : undefined,
      ...(project.date ? {
        type: "article" as const,
        publishedTime: project.date,
        tags: project.tags
      } : {})
    }
  };
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const MDXContent = getMDXComponent(project.code);

  return (
    <>
      {project.date ?
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: project.title,
            description: project.description ?? "",
            image: project.image ? [absoluteUrl(project.image)] : [],
            datePublished: project.date,
            dateModified: project.date,
            url: `${BASE_URL}/projects/${project.slug}`,
            author: {
              "@type": "Person",
              name: SITE_OWNER
            },
            publisher: {
              "@type": "Organization",
              name: SITE_OWNER,
              logo: {
                "@type": "ImageObject",
                url: `${BASE_URL}/static/images/og-image.png`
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
            description={project.description ?? undefined}
            maxWidth="4xl"
            mt={10}
            mx="auto"
            publishedDate={project.date ? dayjs(project.date).format("D MMM YYYY") : undefined}
            readingTimeMinutes={readingTimeMinutes(project.raw)}
            tags={project.tags}
            title={project.title}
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

export default ProjectPage;
