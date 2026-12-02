import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "../../../components/templates/ArticleView";
import { DEFAULT_SEO_CONFIG } from "../../../constants/site.config";
import { publishedWriting } from "../../../content";

type PostPageProps = {
  params: Promise<{ slug: string; }>;
};

export const dynamicParams = false;

export const generateStaticParams = () => publishedWriting.map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({ params }: PostPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = publishedWriting.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      images: [
        {
          url: DEFAULT_SEO_CONFIG.ogImage.url,
          width: DEFAULT_SEO_CONFIG.ogImage.width,
          height: DEFAULT_SEO_CONFIG.ogImage.height,
          alt: post.title
        }
      ],
      publishedTime: post.date,
      tags: post.tags
    }
  };
};

const PostPage = async ({ params }: PostPageProps) => {
  const { slug } = await params;
  const post = publishedWriting.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <ArticleView
      code={post.code}
      date={post.date}
      description={post.description}
      path={`/writing/${post.slug}`}
      raw={post.raw}
      tags={post.tags}
      title={post.title}
    />
  );
};

export default PostPage;
