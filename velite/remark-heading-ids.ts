import { uniqueSlugger } from "../src/utils/slug";

type MdastNode = {
  type: string;
  depth?: number;
  value?: string;
  children?: MdastNode[];
  data?: { hProperties?: Record<string, unknown>; };
};

const textOf = (node: MdastNode): string => node.value ?? (node.children ?? []).map(textOf).join("");

/** Gives every top-level `##` heading an `id`, so the outline and in-page links can point at it. Ids match `outlineFromMarkdown`. */
export const remarkHeadingIds = () => (tree: { children: MdastNode[]; }) => {
  const slug = uniqueSlugger();
  tree.children.forEach((node) => {
    if (node.type !== "heading" || node.depth !== 2) return;
    node.data = {
      ...node.data,
      hProperties: {
        ...node.data?.hProperties,
        id: slug(textOf(node))
      }
    };
  });
};
