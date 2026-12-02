import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects as allProjects } from "@velite";
import { ArticleView } from "../../../components/templates/ArticleView";
import { absoluteUrl } from "../../../utils/content";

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

  return (
    <ArticleView
      code={project.code}
      date={project.date ?? undefined}
      description={project.description ?? undefined}
      image={project.image ?? undefined}
      path={`/projects/${project.slug}`}
      raw={project.raw}
      tags={project.tags}
      title={project.title}
    />
  );
};

export default ProjectPage;
