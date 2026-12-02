import { writing as posts } from "@velite";
import { notFound } from "next/navigation";
import { Provider } from "../../../components/atoms/provider";
import { MDXComponents } from "../../../components/atoms/MDXComponents";
import { getMDXComponent } from "../../../utils/mdx";
import NextImage from "next/image";

export const generateStaticParams = () => posts.map((post) => ({ slug: post.slug }));

// Server component: the MDX runs on the server and the images arrive already sized.
const PostImage = ({ src, alt, width, height, blurDataURL }: { src: string; alt?: string; width: string; height: string; blurDataURL: string; }) => (
  <figure style={{ margin: "24px 0" }}>
    <NextImage
      alt={alt ?? ""} blurDataURL={blurDataURL} height={Number(height)}
      placeholder="blur" sizes="(min-width: 768px) 672px, 100vw" src={src}
      style={{
        width: "100%",
        height: "auto" 
      }} width={Number(width)} />
  </figure>
);

const SpikePost = async ({ params }: { params: Promise<{ slug: string; }>; }) => {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }
  const Content = getMDXComponent(post.code);
  return (
    <Provider>
      <main style={{
        maxWidth: 672,
        margin: "0 auto",
        padding: 32,
        color: "#E4E8EE",
        fontFamily: "sans-serif" 
      }}>
        <h1>{post.title}</h1>
        <Content components={{
          ...MDXComponents,
          PostImage 
        }} />
      </main>
    </Provider>
  );
};

export default SpikePost;
