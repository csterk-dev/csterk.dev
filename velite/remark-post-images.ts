import { processAsset } from "velite";

type MdastNode = {
  type: string;
  url?: string;
  alt?: string | null;
  children?: MdastNode[];
  name?: string;
  attributes?: { type: string; name: string; value: string; }[];
};

type Options = {
  filename: string;
  base: string;
};

const isRelative = (url: string) => /^\.{1,2}\//.test(url);

/**
 * Turns a markdown image alone on a line into a sized `<PostImage>` element.
 * Next's image component needs width and height up front, and Velite only measures images declared in frontmatter.
 */
export const remarkPostImages = ({ filename, base }: Options) => async (tree: { children: MdastNode[]; }, file: { path: string; }) => {
  tree.children = await Promise.all(
    tree.children.map(async (node): Promise<MdastNode> => {
      const image = node.type === "paragraph" && node.children?.length === 1 && node.children[0].type === "image" ? node.children[0] : null;
      if (!image?.url || !isRelative(image.url)) {
        return node;
      }
      const { src, width, height, blurDataURL } = await processAsset(image.url, file.path, filename, base, true);
      const attr = (name: string, value: string) => ({
        type: "mdxJsxAttribute",
        name,
        value
      });
      return {
        type: "mdxJsxFlowElement",
        name: "PostImage",
        attributes: [
          attr("src", src),
          attr("alt", image.alt ?? ""),
          attr("width", String(width)),
          attr("height", String(height)),
          attr("blurDataURL", blurDataURL)
        ],
        children: []
      };
    })
  );
};
