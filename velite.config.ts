import { defineConfig, s } from "velite";
import { remarkHeadingIds } from "./velite/remark-heading-ids";
import { remarkPostImages } from "./velite/remark-post-images";

const ASSET_NAME = "[name]-[hash:8].[ext]";
const ASSET_BASE = "/static/content/";

const postImages = [
  remarkPostImages, {
    filename: ASSET_NAME,
    base: ASSET_BASE
  }
] as [typeof remarkPostImages, ...unknown[]];

const maxWords = (max: number, field: string) => s.string().refine(
  text => text.trim().split(/\s+/).length <= max,
  { message: `${field} must be ${max} words or fewer` }
);

const mdx = {
  copyLinkedFiles: false,
  remarkPlugins: [postImages, remarkHeadingIds]
};

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static/content",
    base: ASSET_BASE,
    name: ASSET_NAME,
    clean: true
  },
  collections: {
    projects: {
      name: "Project",
      pattern: "projects/*.mdx",
      schema: s.object({
        title: s.string(),
        description: s.string().optional(),
        headline: s.string(),
        standfirst: maxWords(25, "standfirst"),
        summary: maxWords(40, "summary"),
        heroImage: s.object({
          src: s.string(),
          alt: s.string(),
          maxWidth: s.string().optional()
        }),
        facts: s.array(s.object({
          label: s.string(),
          value: s.string()
        })).min(3)
          .max(6),
        image: s.string().optional(),
        slug: s.string(),
        date: s.isodate().optional(),
        tags: s.array(s.string()).default([]),
        raw: s.raw(),
        code: s.mdx(mdx)
      })
    },
    writing: {
      name: "Post",
      pattern: "writing/*/index.mdx",
      schema: s.object({
        title: s.string(),
        description: s.string(),
        slug: s.string(),
        date: s.isodate(),
        draft: s.boolean().default(false),
        tags: s.array(s.string()).default([]),
        raw: s.raw(),
        code: s.mdx(mdx)
      })
    }
  }
});
